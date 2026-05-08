const TATTOO_URLS_KEY = 'inkpeek_tattoo_urls';

export function saveTattooUrls(urls: string[]): void {
  if (typeof sessionStorage === 'undefined') return;
  sessionStorage.setItem(TATTOO_URLS_KEY, JSON.stringify(urls));
}

export function loadTattooUrls(): string[] {
  if (typeof sessionStorage === 'undefined') return [];
  try {
    const raw = sessionStorage.getItem(TATTOO_URLS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function clearTattooUrls(): void {
  if (typeof sessionStorage === 'undefined') return;
  sessionStorage.removeItem(TATTOO_URLS_KEY);
}
