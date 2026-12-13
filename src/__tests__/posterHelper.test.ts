import { describe, expect, it } from "vitest";
import { FALLBACK_POSTER, getPosterUrl } from "../helpers/posterHelper";

describe("getPosterUrl", () => {
  it("возвращает заглушку, если постера нет", () => {
    expect(getPosterUrl("N/A")).toBe(FALLBACK_POSTER);
    expect(getPosterUrl("")).toBe(FALLBACK_POSTER);
  });

  it("возвращает исходную ссылку, если постер есть", () => {
    const url = "https://m.media-amazon.com/images/poster.jpg";
    expect(getPosterUrl(url)).toBe(url);
  });
});
