const STORAGE_PREFIX = "energize:progress:v4";

/** Kunci penyimpanan dipisah per akun agar progres tidak tercampur. */
export function progressStorageKey(userId: string) {
  return `${STORAGE_PREFIX}:${userId}`;
}

/** Bersihkan semua cache lokal ENERGIZE (dipanggil saat logout). */
export function clearLocalProgressCache() {
  if (typeof window === "undefined") return;
  try {
    const keys: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith("energize:")) keys.push(k);
    }
    keys.forEach((k) => window.localStorage.removeItem(k));
  } catch {
    /* penyimpanan lokal tidak tersedia */
  }
}
