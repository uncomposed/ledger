const normalizeBase = (base: string) => base.replace(/\/$/, '');

const webBase = (() => {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return normalizeBase(process.env.NEXT_PUBLIC_APP_URL);
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'http://localhost:3000';
})();

const apiBase = (() => {
  if (process.env.NEXT_PUBLIC_API_BASE_URL) {
    return normalizeBase(process.env.NEXT_PUBLIC_API_BASE_URL);
  }
  return 'http://localhost:4000';
})();

export function buildWebUrl(path: string) {
  if (!path.startsWith('/')) {
    throw new Error('Path must start with /');
  }
  return `${webBase}${path}`;
}

export function buildApiUrl(path: string) {
  if (!path.startsWith('/')) {
    throw new Error('Path must start with /');
  }
  return `${apiBase}${path}`;
}
