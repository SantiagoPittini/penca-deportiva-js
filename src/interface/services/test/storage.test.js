import {
  expect,
  test,
  describe,
  beforeEach,
  afterEach,
  jest,
} from "@jest/globals";
import { loadRawData, saveRawData, clearRawData } from "../storage.js";

describe("Storage functions tests", () => {
  beforeEach(() => {
    let store = {};
    global.localStorage = {
      getItem: jest.fn((key) => store[key] || null),
      setItem: jest.fn((key, value) => {
        store[key] = value.toString();
      }),
      removeItem: jest.fn((key) => {
        delete store[key];
      }),
      clear: jest.fn(() => {
        store = {};
      }),
    };
  });

  afterEach(() => {
    delete global.localStorage;
  });

  test("loadRawData returns null if empty", () => {
    expect(loadRawData()).toBeNull();
    expect(global.localStorage.getItem).toHaveBeenCalledWith("penca_app_data");
  });

  test("saveRawData saves JSON correctly and loadRawData loads it", () => {
    let data = { key: "value" };
    saveRawData(data);
    expect(global.localStorage.setItem).toHaveBeenCalledWith(
      "penca_app_data",
      JSON.stringify(data),
    );

    let loaded = loadRawData();
    expect(loaded).toEqual(data);
  });

  test("loadRawData returns null on invalid JSON", () => {
    global.localStorage.setItem("penca_app_data", "invalid-json");
    expect(loadRawData()).toBeNull();
  });

  test("clearRawData removes data", () => {
    let data = { key: "value" };
    saveRawData(data);
    clearRawData();
    expect(global.localStorage.removeItem).toHaveBeenCalledWith(
      "penca_app_data",
    );
    expect(loadRawData()).toBeNull();
  });

  test("saveRawData returns false when localStorage throws an error", () => {
    global.localStorage.setItem = jest.fn(() => {
      throw new Error("Quota exceeded");
    });
    let data = { key: "value" };
    let result = saveRawData(data);
    expect(result).toBe(false);
  });
});
