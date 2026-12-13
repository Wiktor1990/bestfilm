import { describe, expect, it } from "vitest";
import themeReducer, { toggleTheme } from "../store/themeSlice";

describe("themeSlice", () => {
  it("переключает тёмную тему на светлую и обратно", () => {
    const light = themeReducer({ mode: "dark" }, toggleTheme());
    expect(light.mode).toBe("light");
    expect(themeReducer(light, toggleTheme()).mode).toBe("dark");
  });
});
