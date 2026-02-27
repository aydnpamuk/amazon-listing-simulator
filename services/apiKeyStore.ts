// Build-time API key from .env.local via Vite's define
let _apiKey: string = process.env.GEMINI_API_KEY || process.env.API_KEY || '';

export function getApiKey(): string {
  return _apiKey;
}

export function setApiKey(key: string): void {
  _apiKey = key;
}

export function hasApiKey(): boolean {
  return _apiKey.trim().length > 0;
}
