const DEFAULT_WORKER_PORT = '8000';

function withProtocol(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  return `http://${url}`;
}

export function getWorkerUrl(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_WORKER_URL?.trim();
  if (configuredUrl) return withProtocol(configuredUrl);

  if (typeof window !== 'undefined') {
    const { protocol, hostname } = window.location;
    return `${protocol}//${hostname}:${DEFAULT_WORKER_PORT}`;
  }

  return `http://localhost:${DEFAULT_WORKER_PORT}`;
}
