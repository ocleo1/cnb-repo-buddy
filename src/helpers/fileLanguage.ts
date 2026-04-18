// Extension -> Prism language key. Only languages verified present in
// cherry-markdown's bundled Prism build are listed; unknown extensions return
// null and render as plain text in an un-languaged fenced block.
//
// Bundled languages checked against node_modules/cherry-markdown/dist/
// cherry-markdown.esm.js. Kotlin and TOML are NOT shipped in the bundle and
// intentionally excluded.
const EXT_LANG_MAP: Record<string, string> = {
  // JS / TS family
  js: 'javascript',
  mjs: 'javascript',
  cjs: 'javascript',
  jsx: 'jsx',
  ts: 'typescript',
  tsx: 'tsx',
  // Scripting / systems
  py: 'python',
  rb: 'ruby',
  rs: 'rust',
  go: 'go',
  java: 'java',
  php: 'php',
  pl: 'perl',
  lua: 'lua',
  dart: 'dart',
  scala: 'scala',
  swift: 'swift',
  // Shell
  sh: 'bash',
  bash: 'bash',
  ps1: 'powershell',
  bat: 'batch',
  cmd: 'batch',
  // C family
  c: 'c',
  h: 'c',
  cpp: 'cpp',
  hpp: 'cpp',
  cc: 'cpp',
  cs: 'csharp',
  m: 'objectivec',
  mm: 'objectivec',
  // Data / config
  json: 'json',
  yml: 'yaml',
  yaml: 'yaml',
  ini: 'ini',
  properties: 'properties',
  proto: 'protobuf',
  // Markup / styles
  html: 'html',
  htm: 'html',
  xml: 'xml',
  svg: 'svg',
  css: 'css',
  scss: 'scss',
  sass: 'sass',
  less: 'less',
  // Build / infra
  dockerfile: 'dockerfile',
  makefile: 'makefile',
  cmake: 'cmake',
  nginx: 'nginx',
  // Query / graph
  sql: 'sql',
  graphql: 'graphql',
  gql: 'graphql',
  // Other
  glsl: 'glsl',
  tex: 'latex',
  vim: 'vim',
  wasm: 'wasm',
  md: 'markdown',
  markdown: 'markdown'
};

function getFilename(path: string): string {
  const lastSlash = Math.max(path.lastIndexOf('/'), path.lastIndexOf('\\'));
  return lastSlash >= 0 ? path.slice(lastSlash + 1) : path;
}

function getExtension(path: string): string {
  const filename = getFilename(path);
  const lastDot = filename.lastIndexOf('.');
  if (lastDot <= 0) return '';
  return filename.slice(lastDot + 1).toLowerCase();
}

export function getLanguageFromPath(path: string): string | null {
  const filename = getFilename(path).toLowerCase();
  // Files without extension whose whole name is a known language identifier
  // (e.g. `Dockerfile`, `Makefile`).
  if (filename === 'dockerfile') return 'dockerfile';
  if (filename === 'makefile') return 'makefile';

  const ext = getExtension(path);
  return EXT_LANG_MAP[ext] ?? null;
}

export function isMarkdown(path: string): boolean {
  const ext = getExtension(path);
  return ext === 'md' || ext === 'markdown';
}
