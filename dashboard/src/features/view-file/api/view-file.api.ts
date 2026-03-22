import { apiGet } from '@/shared/api';

export interface FileContent {
  path: string;
  content: string;
  mimeType: string;
}

export async function fetchFileContent(path: string): Promise<FileContent> {
  return apiGet<FileContent>(`/api/file?path=${encodeURIComponent(path)}`);
}
