export type FileNodeKind = 'file' | 'directory';

export interface FileNode {
  name: string;
  path: string;
  kind: FileNodeKind;
  children?: FileNode[];
  extension?: string;
  size?: number;
}
