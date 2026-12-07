import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Menggabungkan class Tailwind secara aman tanpa konflik utilitas.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Menambahkan basePath saat aplikasi di-export untuk GitHub Pages.
 */
export function withBasePath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!basePath || !path.startsWith("/") || path.startsWith(basePath)) {
    return path;
  }
  return `${basePath}${path}`;
}
