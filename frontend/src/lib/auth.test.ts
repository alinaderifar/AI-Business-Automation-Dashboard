import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  fetchMe,
  getStoredToken,
  login,
  logout,
  setStoredToken,
} from "./auth";

describe("auth", () => {
  beforeEach(() => {
    setStoredToken(null);
    vi.restoreAllMocks();
  });

  it("stores and retrieves token", () => {
    setStoredToken("abc123");
    expect(getStoredToken()).toBe("abc123");
    setStoredToken(null);
    expect(getStoredToken()).toBeNull();
  });

  it("login stores token from API response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          token: "test-token",
          user: { id: 1, name: "Admin", email: "admin@opsai.demo", role: "admin" },
        }),
      })
    );

    const result = await login("admin@opsai.demo", "password");

    expect(result.token).toBe("test-token");
    expect(getStoredToken()).toBe("test-token");
    expect(result.user.role).toBe("admin");
  });

  it("login throws on failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ message: "Invalid credentials" }),
      })
    );

    await expect(login("bad@opsai.demo", "wrong")).rejects.toThrow(
      "Invalid credentials"
    );
  });

  it("fetchMe returns user when authorized", async () => {
    setStoredToken("valid-token");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          user: { id: 2, name: "Support", email: "support@opsai.demo", role: "support" },
        }),
      })
    );

    const user = await fetchMe();
    expect(user.role).toBe("support");
  });

  it("logout clears token even if API fails", async () => {
    setStoredToken("to-clear");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network")));

    await logout();
    expect(getStoredToken()).toBeNull();
  });
});
