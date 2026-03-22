export const ROUTES = {
  OVERVIEW: '/',
  FILES: '/files',
  TRACKING: '/tracking/:id',
} as const;

export function trackingPath(id: string): string {
  return `/tracking/${id}`;
}
