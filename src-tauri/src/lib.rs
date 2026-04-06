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
        || repo_rel_path.components().any(|component| {
            !matches!(component, Component::Normal(_))
        })
    {
        return Err("Invalid repository path".to_string());
    }

    let clone_dir = repos_root.join(&repo_rel_path);

    // If already cloned, return success
    if clone_dir.join(".git").exists() {
        return Ok(CloneResult {
            success: true,
            path: clone_dir.to_string_lossy().to_string(),
            message: "Repository already cloned".to_string(),
        });
    }

    // Ensure parent directory exists
    std::fs::create_dir_all(&clone_dir)
        .map_err(|e| format!("Failed to create directory: {}", e))?;

    let url = format!("https://cnb.cool/{}.git", repo_path);

    // Clone in a blocking thread since git2 is synchronous
    let clone_dir_clone = clone_dir.clone();
    let repos_root_clone = repos_root.clone();
    let app_clone = app.clone();

    let result = tauri::async_runtime::spawn_blocking(move || {
        do_clone(&app_clone, &url, &token, &clone_dir_clone, &repos_root_clone)
    })

    .await
    .map_err(|e| format!("Clone task failed: {}", e))?;

    result
}

#[tauri::command]
async fn get_file_structure(
    app: AppHandle,
    repo_path: String,
) -> Result<Vec<FileNode>, String> {
    let app_data_dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Failed to get app data dir: {}", e))?;

    let repos_root = app_data_dir.join("repos");
    let repo_rel_path = PathBuf::from(&repo_path);

    if repo_rel_path.as_os_str().is_empty()
        || repo_rel_path.is_absolute()
        || repo_rel_path.components().any(|component| {
            !matches!(component, Component::Normal(_))
        })
    {
        return Err("Invalid repository path".to_string());
    }

    let repo_full_path = repos_root.join(&repo_rel_path);

    if !repo_full_path.exists() {
        return Err("Repository not found".to_string());
    }

    read_directory(&repo_full_path, &repo_full_path)
}

fn read_directory(dir: &PathBuf, base_path: &PathBuf) -> Result<Vec<FileNode>, String> {
    let mut nodes = Vec::new();

    let entries = fs::read_dir(dir)
        .map_err(|e| format!("Failed to read directory: {}", e))?;

    for entry in entries {
        let entry = entry.map_err(|e| format!("Failed to read entry: {}", e))?;
        let path = entry.path();
        let file_name = entry
            .file_name()
            .to_string_lossy()
            .to_string();

        // Skip .git directory
        if file_name == ".git" {
            continue;
        }

        let relative_path = path
            .strip_prefix(base_path)
            .unwrap_or(&path)
            .to_string_lossy()
            .to_string();

        if path.is_dir() {
            let children = read_directory(&path, base_path).ok();
            nodes.push(FileNode {
                label: file_name,
                value: relative_path,
                children,
                is_file: Some(false),
            });
        } else {
            nodes.push(FileNode {
                label: file_name,
                value: relative_path,
                children: None,
                is_file: Some(true),
            });
        }
    }

    // Sort: directories first, then files, alphabetically
    nodes.sort_by(|a, b| {
        match (a.is_file, b.is_file) {
            (Some(false), Some(true)) => std::cmp::Ordering::Less,
            (Some(true), Some(false)) => std::cmp::Ordering::Greater,
            _ => a.label.to_lowercase().cmp(&b.label.to_lowercase()),
        }
    });

    Ok(nodes)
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

    let mut builder = git2::build::RepoBuilder::new();
    builder.fetch_options(fetch_options);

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
        .invoke_handler(tauri::generate_handler![git_clone, get_file_structure])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
