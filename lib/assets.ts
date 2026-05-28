import rawAssets from "@/content/asset-manifest.json";
import rawFrames from "@/content/frames-manifest.json";

type AssetManifest = {
  bucket: string;
  projectId: string;
  ref: string;
  images: Record<string, string>;
  videos: Record<string, string>;
};

type FramesManifest = {
  frameCount: number;
  frameDir: string;
  fps: number;
  width: number;
  frameUrlTemplate?: string;
};

export const assetManifest = rawAssets as AssetManifest;
export const framesManifest = rawFrames as FramesManifest;

/** CDN url for an image slot, or "" when not generated yet. */
export function img(slot: string): string {
  return assetManifest.images?.[slot] ?? "";
}

/** CDN url for a video slot, or "" when not generated yet. */
export function video(slot: string): string {
  return assetManifest.videos?.[slot] ?? "";
}

/**
 * Frame URL pattern for ScrollCanvas. Prefers the CDN template written by
 * upload-frames.ts; falls back to the local frameDir during pre-upload runs.
 */
export function framePattern(): string {
  return (
    framesManifest.frameUrlTemplate ??
    `${framesManifest.frameDir}/frame-{NNNN}.jpg`
  );
}
