export interface ApiSuccess<T> {
  data: T;
  ok: true;
}

export interface ApiError {
  message: string;
  ok: false;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}
