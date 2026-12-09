const bucketMarker = "/storage/v1/object/sign/portfolio-photos/";
const photoEndpoint = "/functions/v1/portfolio-photo";

export function portfolioPhotoPath(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    const path = url.pathname === photoEndpoint
      ? url.searchParams.get("path")
      : url.pathname.startsWith(bucketMarker)
        ? decodeURIComponent(url.pathname.slice(bucketMarker.length))
        : null;
    return path && /^[a-zA-Z0-9_-]+\.(jpg|png|webp)$/.test(path) ? path : null;
  } catch { return null; }
}

export function portfolioPhotoUrl(baseUrl: string, path: string): string {
  return `${baseUrl}${photoEndpoint}?path=${encodeURIComponent(path)}`;
}