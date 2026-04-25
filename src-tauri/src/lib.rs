use serde::Serialize;
use std::fs;
use std::path::{Component, PathBuf};
use std::sync::{Arc, Mutex};
use tauri::{AppHandle, Emitter, Manager};

#[derive(Clone, Serialize)]
struct CloneProgress {
    phase: String,
    received_objects: usize,
    total_objects: usize,
    indexed_deltas: usize,
    total_deltas: usize,
    received_bytes: usize,
    percent: u8,
}

#[derive(Clone, Serialize)]
struct CloneResult {
    success: bool,
    path: String,
    message: String,
}

#[derive(Clone, Serialize)]
struct FileNode {
    label: String,
    value: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    children: Option<Vec<FileNode>>,
    #[serde(skip_serializing_if = "Option::is_none")]
    is_file: Option<bool>,
}

#[derive(Clone, Serialize)]
struct FileContent {
    content: String,
    size: u64,
    is_binary: bool,
    too_large: bool,
}

const MAX_PREVIEW_BYTES: u64 = 1024 * 1024; // 1MB

#[tauri::command]
async fn git_clone(
    app: AppHandle,
    repo_path: String,
    token: String,
) -> Result<CloneResult, String> {
    let app_data_dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Failed to get app data dir: {}", e))?;

    let repos_root = app_data_dir.join("repos");
    let repo_rel_path = PathBuf::from(&repo_path);

    if repo_rel_path.as_os_str().is_empty()
        || repo_rel_path.is_absolute()
        || repo_rel_path
            .components()
            .any(|component| !matches!(component, Component::Normal(_)))
    {
        return Err("Invalid repository path".to_string());
    }

    let clone_dir = repos_root.join(&repo_rel_path);

    // Remove any stale git lock files that would block cloning or repo use
    for lock_file in &[".git/config.lock", ".git/index.lock", ".git/HEAD.lock"] {
        let lock_path = clone_dir.join(lock_file);
        if lock_path.exists() {
            let _ = std::fs::remove_file(&lock_path);
        }
    }

    // If a valid git repo already exists, reuse it
    if clone_dir.join(".git/HEAD").exists() {
        return Ok(CloneResult {
            success: true,
            path: clone_dir.to_string_lossy().to_string(),
            message: "Repository already cloned".to_string(),
        });
    }

    // Clean up any incomplete clone directory before retrying
    if clone_dir.exists() {
        std::fs::remove_dir_all(&clone_dir)
            .map_err(|e| format!("Failed to clean up existing directory: {}", e))?;
    }

    let url = format!("https://cnb.cool/{}.git", repo_path);

    // Clone in a blocking thread since git2 is synchronous
    let clone_dir_clone = clone_dir.clone();
    let repos_root_clone = repos_root.clone();
    let app_clone = app.clone();

    let result = tauri::async_runtime::spawn_blocking(move || {
        do_clone(
            &app_clone,
            &url,
            &token,
            &clone_dir_clone,
            &repos_root_clone,
        )
    })
    .await
    .map_err(|e| format!("Clone task failed: {}", e))?;

    result
}

#[tauri::command]
async fn get_file_structure(app: AppHandle, repo_path: String) -> Result<Vec<FileNode>, String> {
    let app_data_dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Failed to get app data dir: {}", e))?;

    let repos_root = app_data_dir.join("repos");
    let repo_rel_path = PathBuf::from(&repo_path);

    if !is_safe_relative_path(&repo_rel_path) {
        return Err("Invalid repository path".to_string());
    }

    let repo_full_path = repos_root.join(&repo_rel_path);

    if !repo_full_path.exists() {
        return Err("Repository not found".to_string());
    }

    let canonical_repo_full_path = fs::canonicalize(&repo_full_path)
        .map_err(|e| format!("Failed to resolve repository path: {}", e))?;
    let canonical_repos_root = fs::canonicalize(&repos_root)
        .map_err(|e| format!("Failed to resolve repos root: {}", e))?;

    if !canonical_repo_full_path.starts_with(&canonical_repos_root) {
        return Err("Repository path escapes sandbox".to_string());
    }

    read_directory(&repo_full_path, &repo_full_path, &canonical_repo_full_path)
}

fn read_directory(
    dir: &PathBuf,
    base_path: &PathBuf,
    canonical_repo_root: &PathBuf,
) -> Result<Vec<FileNode>, String> {
    let mut nodes = Vec::new();

    let canonical_dir =
        fs::canonicalize(dir).map_err(|e| format!("Failed to resolve directory path: {}", e))?;
    if !canonical_dir.starts_with(canonical_repo_root) {
        return Err("Directory path escapes sandbox".to_string());
    }

    let entries = fs::read_dir(dir).map_err(|e| format!("Failed to read directory: {}", e))?;

    for entry in entries {
        let entry = entry.map_err(|e| format!("Failed to read entry: {}", e))?;
        let path = entry.path();
        let file_name = entry.file_name().to_string_lossy().to_string();

        // Skip .git directory
        if file_name == ".git" {
            continue;
        }

        let metadata = fs::symlink_metadata(&path)
            .map_err(|e| format!("Failed to read entry metadata: {}", e))?;

        // Skip symlinks to avoid escaping the repo sandbox.
        if metadata.file_type().is_symlink() {
            continue;
        }

        let canonical_path =
            fs::canonicalize(&path).map_err(|e| format!("Failed to resolve entry path: {}", e))?;
        if !canonical_path.starts_with(canonical_repo_root) {
            continue;
        }

        let relative_path = path
            .strip_prefix(base_path)
            .unwrap_or(&path)
            .to_string_lossy()
            .to_string();

        if metadata.is_dir() {
            let children = read_directory(&path, base_path, canonical_repo_root).ok();
            nodes.push(FileNode {
                label: file_name,
                value: relative_path,
                children,
                is_file: Some(false),
            });
        } else if metadata.is_file() {
            nodes.push(FileNode {
                label: file_name,
                value: relative_path,
                children: None,
                is_file: Some(true),
            });
        }
    }

    // Sort: directories first, then files, alphabetically
    nodes.sort_by(|a, b| match (a.is_file, b.is_file) {
        (Some(false), Some(true)) => std::cmp::Ordering::Less,
        (Some(true), Some(false)) => std::cmp::Ordering::Greater,
        _ => a.label.to_lowercase().cmp(&b.label.to_lowercase()),
    });

    Ok(nodes)
}

fn is_safe_relative_path(path: &PathBuf) -> bool {
    !path.as_os_str().is_empty()
        && !path.is_absolute()
        && path
            .components()
            .all(|component| matches!(component, Component::Normal(_)))
}

#[tauri::command]
async fn read_file_content(
    app: AppHandle,
    repo_path: String,
    file_path: String,
) -> Result<FileContent, String> {
    let app_data_dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Failed to get app data dir: {}", e))?;

    let repos_root = app_data_dir.join("repos");
    let repo_rel_path = PathBuf::from(&repo_path);
    let file_rel_path = PathBuf::from(&file_path);

    if !is_safe_relative_path(&repo_rel_path) {
        return Err("Invalid repository path".to_string());
    }
    if !is_safe_relative_path(&file_rel_path) {
        return Err("Invalid file path".to_string());
    }

    let repo_full_path = repos_root.join(&repo_rel_path);
    if !repo_full_path.exists() {
        return Err("Repository not found".to_string());
    }

    let canonical_repo_full_path = fs::canonicalize(&repo_full_path)
        .map_err(|e| format!("Failed to resolve repository path: {}", e))?;
    let canonical_repos_root = fs::canonicalize(&repos_root)
        .map_err(|e| format!("Failed to resolve repos root: {}", e))?;

    if !canonical_repo_full_path.starts_with(&canonical_repos_root) {
        return Err("Repository path escapes sandbox".to_string());
    }

    let full_path = repo_full_path.join(&file_rel_path);

    let metadata = fs::symlink_metadata(&full_path)
        .map_err(|e| format!("Failed to read file metadata: {}", e))?;

    if metadata.file_type().is_symlink() {
        return Err("Symlinks are not allowed".to_string());
    }

    if !metadata.is_file() {
        return Err("Path is not a file".to_string());
    }

    let canonical_full_path =
        fs::canonicalize(&full_path).map_err(|e| format!("Failed to resolve file path: {}", e))?;
    if !canonical_full_path.starts_with(&canonical_repo_full_path) {
        return Err("File path escapes repository sandbox".to_string());
    }

    let size = metadata.len();

    if size > MAX_PREVIEW_BYTES {
        return Ok(FileContent {
            content: String::new(),
            size,
            is_binary: false,
            too_large: true,
        });
    }

    let bytes =
        fs::read(&canonical_full_path).map_err(|e| format!("Failed to read file: {}", e))?;

    // Binary detection: null bytes in the first 8KB.
    let sniff_len = bytes.len().min(8192);
    let has_null_byte = bytes[..sniff_len].iter().any(|&b| b == 0);
    if has_null_byte {
        return Ok(FileContent {
            content: String::new(),
            size,
            is_binary: true,
            too_large: false,
        });
    }

    match String::from_utf8(bytes) {
        Ok(content) => Ok(FileContent {
            content,
            size,
            is_binary: false,
            too_large: false,
        }),
        // Non-UTF-8 content treated as binary for v1.
        Err(_) => Ok(FileContent {
            content: String::new(),
            size,
            is_binary: true,
            too_large: false,
        }),
    }
}

fn do_clone(
    app: &AppHandle,
    url: &str,
    token: &str,
    clone_dir: &PathBuf,
    repos_root: &PathBuf,
) -> Result<CloneResult, String> {
    let last_percent = Arc::new(Mutex::new(0u8));

    let mut callbacks = git2::RemoteCallbacks::new();

    // Auth via token
    let token_owned = token.to_string();
    callbacks.credentials(move |_url, _username_from_url, _allowed_types| {
        git2::Cred::userpass_plaintext("cnb", &token_owned)
    });

    // Progress callback
    let app_progress = app.clone();
    let last_percent_progress = last_percent.clone();
    callbacks.transfer_progress(move |stats| {
        let received = stats.received_objects();
        let total = stats.total_objects();
        let indexed = stats.indexed_deltas();
        let total_deltas = stats.total_deltas();
        let bytes = stats.received_bytes();

        let percent = if total > 0 {
            let obj_pct = (received as f64 / total as f64) * 80.0;
            let delta_pct = if total_deltas > 0 {
                (indexed as f64 / total_deltas as f64) * 20.0
            } else {
                0.0
            };
            (obj_pct + delta_pct).min(100.0) as u8
        } else {
            0
        };

        // Only emit if percent changed to avoid flooding
        let mut last = last_percent_progress.lock().unwrap();
        if percent != *last {
            *last = percent;
            let _ = app_progress.emit(
                "clone-progress",
                CloneProgress {
                    phase: if received < total {
                        "Receiving objects".to_string()
                    } else {
                        "Resolving deltas".to_string()
                    },
                    received_objects: received,
                    total_objects: total,
                    indexed_deltas: indexed,
                    total_deltas,
                    received_bytes: bytes,
                    percent,
                },
            );
        }
        true
    });

    let mut fetch_options = git2::FetchOptions::new();
    fetch_options.remote_callbacks(callbacks);
    fetch_options.download_tags(git2::AutotagOption::None);

    let mut builder = git2::build::RepoBuilder::new();
    builder.fetch_options(fetch_options);
    builder.clone_local(git2::build::CloneLocal::Auto);

    match builder.clone(url, clone_dir) {
        Ok(_repo) => {
            let _ = app.emit(
                "clone-progress",
                CloneProgress {
                    phase: "Complete".to_string(),
                    received_objects: 0,
                    total_objects: 0,
                    indexed_deltas: 0,
                    total_deltas: 0,
                    received_bytes: 0,
                    percent: 100,
                },
            );
            Ok(CloneResult {
                success: true,
                path: clone_dir.to_string_lossy().to_string(),
                message: "Clone completed successfully".to_string(),
            })
        }
        Err(e) => {
            // Clean up failed clone directory only when target stays inside repos root
            if clone_dir.starts_with(repos_root) {
                let _ = std::fs::remove_dir_all(clone_dir);
            }
            Err(format!("Git clone failed: {}", e))
        }
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_store::Builder::new().build())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_http::init())
        .invoke_handler(tauri::generate_handler![
            git_clone,
            get_file_structure,
            read_file_content
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
