import { afterEach, describe, expect, it, vi } from "vitest";
import { api } from "./api";

afterEach(() => vi.unstubAllGlobals());
describe("API client", () => {
  it("sends authenticated JSON requests to the development proxy", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => ({ id: "1" }) });
    vi.stubGlobal("fetch", fetchMock);
    await expect(
      api("/entries", {
        method: "POST",
        token: "test-token",
        body: { mood: 0 },
      }),
    ).resolves.toEqual({ id: "1" });
    expect(fetchMock).toHaveBeenCalledWith(
      "/backend/entries",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer test-token",
        },
        body: '{"mood":0}',
      }),
    );
  });
  it("reports server validation and network errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue({
          ok: false,
          json: async () => ({ message: ["Invalid mood", "Invalid date"] }),
        }),
    );
    await expect(api("/entries")).rejects.toThrow("Invalid mood, Invalid date");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    await expect(api("/entries")).rejects.toThrow(
      "Cannot connect to the server",
    );
  });
});
