import { describe, expect, it } from "vitest";
import { computeVisitorHash, isSameSession, todayKey } from "@/lib/analytics/visitor";

describe("computeVisitorHash", () => {
  it("is deterministic for the same salt/ip/user-agent", () => {
    const a = computeVisitorHash("salt1", "1.2.3.4", "Mozilla/5.0");
    const b = computeVisitorHash("salt1", "1.2.3.4", "Mozilla/5.0");
    expect(a).toBe(b);
  });

  it("changes when the salt rotates (different day)", () => {
    const a = computeVisitorHash("salt-day1", "1.2.3.4", "Mozilla/5.0");
    const b = computeVisitorHash("salt-day2", "1.2.3.4", "Mozilla/5.0");
    expect(a).not.toBe(b);
  });

  it("changes when the IP or UA differs", () => {
    const base = computeVisitorHash("salt1", "1.2.3.4", "Mozilla/5.0");
    expect(computeVisitorHash("salt1", "5.6.7.8", "Mozilla/5.0")).not.toBe(base);
    expect(computeVisitorHash("salt1", "1.2.3.4", "Chrome/1.0")).not.toBe(base);
  });

  it("never looks like a raw IP (sanity check on output shape)", () => {
    const hash = computeVisitorHash("salt1", "1.2.3.4", "Mozilla/5.0");
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
  });
});

describe("todayKey", () => {
  it("formats as YYYY-MM-DD", () => {
    expect(todayKey(new Date("2026-03-05T12:00:00Z"))).toBe("2026-03-05");
  });
});

describe("isSameSession", () => {
  it("is true for gaps under 30 minutes", () => {
    const last = new Date("2026-01-01T10:00:00Z");
    const now = new Date("2026-01-01T10:29:00Z");
    expect(isSameSession(last, now)).toBe(true);
  });

  it("is false for gaps of 30 minutes or more", () => {
    const last = new Date("2026-01-01T10:00:00Z");
    const now = new Date("2026-01-01T10:30:00Z");
    expect(isSameSession(last, now)).toBe(false);
  });

  it("is false for gaps well over 30 minutes", () => {
    const last = new Date("2026-01-01T10:00:00Z");
    const now = new Date("2026-01-01T12:00:00Z");
    expect(isSameSession(last, now)).toBe(false);
  });
});
