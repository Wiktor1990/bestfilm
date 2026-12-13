import { describe, expect, it } from "vitest";
import { getErrorMessage } from "../helpers/errorHelper";

describe("getErrorMessage", () => {
  it("сообщает о проблеме с интернетом при FETCH_ERROR", () => {
    expect(
      getErrorMessage({ status: "FETCH_ERROR", error: "Failed to fetch" }),
    ).toMatch(/интернет/);
  });

  it("сообщает о неверном ключе при 401", () => {
    expect(getErrorMessage({ status: 401, data: {} })).toMatch(/API-ключ/);
  });

  it("возвращает пустую строку, если ошибки нет", () => {
    expect(getErrorMessage(undefined)).toBe("");
  });
});
