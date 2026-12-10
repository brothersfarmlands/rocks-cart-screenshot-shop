import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { StoreProvider, useStore } from "./store";
import { resolveTheme } from "./theme";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
});
afterEach(cleanup);

describe("Appearance preference", () => {
  it("defaults to light, including missing or invalid saved preferences", () => {
    expect(resolveTheme(undefined)).toBe("light");
    expect(resolveTheme("system")).toBe("light");
    const { result } = renderHook(() => useStore(), { wrapper: StoreProvider });
    expect(result.current.theme).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("applies dark and remembers it after reopening the app", async () => {
    const first = renderHook(() => useStore(), { wrapper: StoreProvider });
    act(() => first.result.current.setTheme("dark"));
    expect(first.result.current.theme).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(JSON.parse(localStorage.getItem("rockscart:v1") ?? "{}").theme).toBe("dark");
    first.unmount();
    const reopened = renderHook(() => useStore(), { wrapper: StoreProvider });
    await waitFor(() => expect(reopened.result.current.theme).toBe("dark"));
    expect(document.documentElement.style.colorScheme).toBe("dark");
  });

  it("switches back to light and saves the choice", () => {
    const { result } = renderHook(() => useStore(), { wrapper: StoreProvider });
    act(() => result.current.setTheme("dark"));
    act(() => result.current.setTheme("light"));
    expect(result.current.theme).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(JSON.parse(localStorage.getItem("rockscart:v1") ?? "{}").theme).toBe("light");
  });
});

describe("WhatsApp notifications choice", () => {
  it("is on by default, also for settings saved before the option existed", async () => {
    localStorage.setItem("rockscart:v1", JSON.stringify({ prefs: { orders: false, offers: true, newProducts: false, promotions: false } }));
    const { result } = renderHook(() => useStore(), { wrapper: StoreProvider });
    await waitFor(() => expect(result.current.prefs.orders).toBe(false));
    expect(result.current.prefs.whatsapp).toBe(true);
  });

  it("remembers when the user turns it off", async () => {
    const first = renderHook(() => useStore(), { wrapper: StoreProvider });
    act(() => first.result.current.setPref("whatsapp", false));
    first.unmount();
    const reopened = renderHook(() => useStore(), { wrapper: StoreProvider });
    await waitFor(() => expect(reopened.result.current.prefs.whatsapp).toBe(false));
  });
});
