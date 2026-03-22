export const API_BASE = import.meta.env.VITE_API_BASE ?? '';
export const SSE_URL = `${API_BASE}/api/events`;
export const DEV_MODE = import.meta.env.DEV;
