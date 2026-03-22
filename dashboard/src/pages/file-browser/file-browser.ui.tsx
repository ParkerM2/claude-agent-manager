import { FileTreePanel } from '@/widgets/file-tree-panel';
import { MarkdownPreview } from '@/widgets/markdown-preview';

export function FileBrowserPage(): JSX.Element {
  return (
    <div className="p-6 flex flex-col gap-4">
      <h1 className="text-2xl font-bold">File Browser</h1>
      <div className="flex gap-4">
        <FileTreePanel />
        <MarkdownPreview />
      </div>
    </div>
  );
}
