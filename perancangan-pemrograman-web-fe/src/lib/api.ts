// src/lib/api.ts
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export { API_URL };

export async function fetchBackendHello(): Promise<string> {
  const res = await fetch(`${API_URL}/`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.text();
}
