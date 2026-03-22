interface FileIconProps {
  extension?: string;
}

const EXTENSION_ICONS: Record<string, string> = {
  ts: '📄',
  tsx: '⚛️',
  js: '📄',
  jsx: '⚛️',
  md: '📝',
  json: '📋',
  css: '🎨',
  html: '🌐',
};

export function FileIcon({ extension }: FileIconProps): JSX.Element {
  const icon = extension ? (EXTENSION_ICONS[extension] ?? '📄') : '📄';
  return <span className="text-sm">{icon}</span>;
}
