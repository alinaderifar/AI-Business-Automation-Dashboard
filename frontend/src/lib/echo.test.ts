import { beforeEach, describe, expect, it, vi } from "vitest";
import { isPusherConfigured } from "./echo";

describe("echo", () => {
  const originalKey = process.env.NEXT_PUBLIC_PUSHER_APP_KEY;

  beforeEach(() => {
    process.env.NEXT_PUBLIC_PUSHER_APP_KEY = originalKey;
  });

  it("isPusherConfigured returns false without key", () => {
    process.env.NEXT_PUBLIC_PUSHER_APP_KEY = "";
    expect(isPusherConfigured()).toBe(false);
  });

  it("isPusherConfigured returns true with key", () => {
    process.env.NEXT_PUBLIC_PUSHER_APP_KEY = "test-key";
    expect(isPusherConfigured()).toBe(true);
  });
});
