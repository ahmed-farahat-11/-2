import { lazy, type ComponentType } from 'react';

const CHUNK_RELOAD_KEY = 'medestra_chunk_reload_ts';

export const isChunkLoadError = (err: unknown): boolean => {
  const msg = err instanceof Error ? err.message : String(err || '');
  return /Failed to fetch dynamically imported module|Importing a module script failed|Loading chunk|ChunkLoadError|error loading dynamically imported module/i.test(
    msg
  );
};

export const tryOneTimeReload = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    const lastReload = Number(sessionStorage.getItem(CHUNK_RELOAD_KEY) || '0');
    if (Date.now() - lastReload > 15000) {
      sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()));
      window.location.reload();
      return true;
    }
  } catch {
    window.location.reload();
    return true;
  }
  return false;
};

export function lazyWithRetry<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      return await factory();
    } catch {
      try {
        await new Promise((r) => setTimeout(r, 350));
        return await factory();
      } catch (secondErr) {
        if (isChunkLoadError(secondErr) && tryOneTimeReload()) {
          return new Promise<{ default: T }>(() => {});
        }
        throw secondErr;
      }
    }
  });
}
