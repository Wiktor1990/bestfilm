import type { SyntheticEvent } from "react";

export const FALLBACK_POSTER = "/no-poster.svg";

export const getPosterUrl = (poster: string): string => {
  if (!poster || poster === "N/A") {
    return FALLBACK_POSTER;
  }
  return poster;
};

export const handlePosterError = (e: SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget;
  if (!img.src.endsWith(FALLBACK_POSTER)) {
    img.src = FALLBACK_POSTER;
  }
};
