export function toBrowserPath(base, path) {
  base = normalizeBase(base);
  if (base && path?.startsWith('/')) {
    return base + path;
  } else {
    return path;
  }
}

export function toAppPath(base, pathname) {
  base = normalizeBase(base);
  if (base) {
    return pathname.replace(RegExp(`^${base}`), '') || '/';
  } else {
    return pathname;
  }
}

function normalizeBase(base) {
  return base === '/' ? null : base;
}
