import sizes from "./imageSizes.json";

type Size = { width: number; height: number };

const table = sizes as Record<string, Size>;

export function imgSize(src: string): Partial<Size> {
  return table[src] ?? {};
}
