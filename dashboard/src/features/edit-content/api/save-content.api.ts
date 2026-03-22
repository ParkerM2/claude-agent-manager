import { apiPut } from '@/shared/api';

export interface SaveContentPayload {
  path: string;
  content: string;
}

export interface SaveContentResult {
  path: string;
  saved: boolean;
}

export async function saveFileContent(payload: SaveContentPayload): Promise<SaveContentResult> {
  return apiPut<SaveContentResult>('/api/file', payload);
}
