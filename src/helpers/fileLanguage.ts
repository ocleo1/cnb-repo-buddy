// Extension -> Prism language key. Only languages bundled in cherry-markdown's
// Prism build are listed; others fall back to null (rendered as plain text
// inside an un-languaged fenced block). Cherry's bundle includes c, go, html,
// javascript (incl. ts/tsx via fallback), json, less, python, scss, sql,
// swift, xml, and more.
//
// NOTE: Prism's CodeBlock in cherry falls back to `javascript` when a language
// is unrecognized (see cherry-markdown/packages/.../CodeBlock.js:291). To avoid
// TypeScript/Rust/YAML getting JS-colored incorrectly, we deliberately omit
// unsupported langs so they render as plain text instead.
const EXT_LANG_MAP: Record<string, string> = {
  // JS family — cherry bundles javascript; TS/TSX have no standalone lang in
  // the bundle, but JS highlighter is a reasonable fit for most of the syntax.
  js: 'javascript',
  jsx: 'javascript',
  mjs: 'javascript',
  cjs: 'javascript',
  ts: 'javascript',
  tsx: 'javascript',
  // Other bundled languages
  py: 'python',
  go: 'go',
  json: 'json',
  sql: 'sql',
  c: 'c',
  h: 'c',
  swift: 'swift',
  scss: 'scss',
  less: 'less',
  html: 'html',
  htm: 'html',
  xml: 'xml',
  svg: 'xml',
  lua: 'lua',
  r: 'r',
  scala: 'scala',
  ini: 'ini',
  properties: 'properties',
  cmake: 'cmake',
  makefile: 'makefile',
  graphql: 'graphql',
  gql: 'graphql',
  glsl: 'glsl',
  md: 'markdown',
  markdown: 'markdown'
};

function getExtension(path: string): string {
  const lastSlash = Math.max(path.lastIndexOf('/'), path.lastIndexOf('\\'));
  const filename = lastSlash >= 0 ? path.slice(lastSlash + 1) : path;
  const lastDot = filename.lastIndexOf('.');
  if (lastDot <= 0) return '';
  return filename.slice(lastDot + 1).toLowerCase();
}

export function getLanguageFromPath(path: string): string | null {
  const ext = getExtension(path);
  return EXT_LANG_MAP[ext] ?? null;
}

export function isMarkdown(path: string): boolean {
  const ext = getExtension(path);
  return ext === 'md' || ext === 'markdown';
}
