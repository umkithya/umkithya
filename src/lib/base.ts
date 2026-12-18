// Base path for GitHub Pages (e.g. "/umkithya"). Empty in local dev.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${basePath}${path}`;
