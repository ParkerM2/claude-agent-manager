import type { FileNode } from '../model/file-node.types';
import { FileIcon } from './file-icon';

interface FileNodeLabelProps {
  node: FileNode;
}

export function FileNodeLabel({ node }: FileNodeLabelProps): JSX.Element {
  return (
    <span className="flex items-center gap-1 text-sm">
      {node.kind === 'directory' ? (
        <span>📁</span>
      ) : (
        <FileIcon extension={node.extension} />
      )}
      <span>{node.name}</span>
    </span>
  );
}
