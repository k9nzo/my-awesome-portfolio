export function photoPath(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.pathname !== "/functions/v1/portfolio-photo") return null;
    const path = url.searchParams.get("path");
    return path && /^[a-zA-Z0-9_-]+\.(jpg|png|webp)$/.test(path) ? path : null;
  } catch { return null; }
}

export function isPublishedPhoto(path: string, images: (string | null)[]): boolean {
  return images.some(image => photoPath(image) === path);
}