const key = 'beryl-grants';
const duration = 7 * 24 * 60 * 60 * 1000;

export function createAccess(codes, environment = globalThis, now = Date.now) {
  let storage;
  for (const name of ['localStorage', 'sessionStorage']) {
    try {
      const candidate = environment[name];
      candidate.setItem(key + '-probe', '1');
      candidate.removeItem(key + '-probe');
      storage = candidate;
      break;
    } catch {
      // Try the next storage provider.
    }
  }

  let acquired = new Set();
  let expiresAt = 0;

  function save() {
    try {
      if (acquired.size) {
        storage?.setItem(key, JSON.stringify({ version: 1, acquiredGrants: [...acquired], expiresAt }));
      } else {
        storage?.removeItem(key);
      }
    } catch {
      // Keep grants in memory if storage becomes unavailable during this visit.
    }
  }

  try {
    const saved = JSON.parse(storage?.getItem(key) ?? 'null');
    if (saved?.version === 1 && Array.isArray(saved.acquiredGrants) &&
        Number.isFinite(saved.expiresAt) && saved.expiresAt > now() &&
        saved.acquiredGrants.every((hash) => codes.has(hash))) {
      acquired = new Set(saved.acquiredGrants);
      expiresAt = now() + duration;
    }
  } catch {
    // Invalid stored data is cleared below.
  }
  save();

  function expire() {
    if (acquired.size && expiresAt <= now()) {
      acquired.clear();
      save();
    }
  }

  return {
    level(record) {
      expire();
      let highest = 0;
      for (const hash of acquired) {
        const grant = codes.get(hash);
        const value = Object.hasOwn(grant, record) ? grant[record] : 0;
        if (Number.isSafeInteger(value) && value > highest) highest = value;
      }
      return highest;
    },
    async register(input) {
      const code = input.trim().toUpperCase();
      const digest = await environment.crypto.subtle.digest('SHA-256', new TextEncoder().encode(code));
      const hash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
      expire();
      if (!codes.has(hash)) return 'invalid';
      if (acquired.has(hash)) return 'duplicate';
      acquired.add(hash);
      expiresAt = now() + duration;
      save();
      return 'registered';
    },
  };
}
