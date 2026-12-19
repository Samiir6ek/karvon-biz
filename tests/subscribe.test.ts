import { describe, expect, it, beforeEach } from "vitest";
import { POST } from "@/app/api/subscribe/route";
import { db } from "@/lib/db/client";

function makeRequest(body: unknown, ip = "203.0.113.1") {
  return new Request("http://localhost/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  });
}

describe("POST /api/subscribe", () => {
  beforeEach(async () => {
    await db.subscriber.deleteMany({ where: { email: { contains: "vitest-" } } });
  });

  it("creates a subscriber for a valid submission", async () => {
    const email = "vitest-valid@example.com";
    const res = await POST(
      makeRequest({ email, consent: true, source: "footer" }, "203.0.113.10")
    );
    const data = await res.json();
    expect(data.ok).toBe(true);

    const row = await db.subscriber.findUnique({ where: { email } });
    expect(row?.status).toBe("active");
    expect(row?.source).toBe("footer");
  });

  it("rejects a duplicate active email", async () => {
    const email = "vitest-dup@example.com";
    await db.subscriber.create({
      data: {
        email,
        source: "footer",
        unsubscribeToken: "token-dup",
        consentAt: new Date(),
      },
    });

    const res = await POST(
      makeRequest({ email, consent: true, source: "footer" }, "203.0.113.11")
    );
    const data = await res.json();
    expect(res.status).toBe(409);
    expect(data.error).toBe("duplicate");
  });

  it("pretends success when the honeypot field is filled", async () => {
    const email = "vitest-honeypot@example.com";
    const res = await POST(
      makeRequest(
        { email, consent: true, source: "footer", company: "I am a bot" },
        "203.0.113.12"
      )
    );
    const data = await res.json();
    expect(data.ok).toBe(true);

    const row = await db.subscriber.findUnique({ where: { email } });
    expect(row).toBeNull();
  });

  it("rejects submissions without consent", async () => {
    const email = "vitest-noconsent@example.com";
    const res = await POST(
      makeRequest({ email, consent: false, source: "footer" }, "203.0.113.13")
    );
    const data = await res.json();
    expect(res.status).toBe(400);
    expect(data.error).toBe("consent_required");
  });

  it("rate-limits repeated submissions from the same IP", async () => {
    const ip = `203.0.113.${Math.floor(Math.random() * 200) + 20}`;
    let lastStatus = 200;
    for (let i = 0; i < 6; i++) {
      const res = await POST(
        makeRequest(
          { email: `vitest-rl-${i}@example.com`, consent: true, source: "footer" },
          ip
        )
      );
      lastStatus = res.status;
    }
    expect(lastStatus).toBe(429);
  });
});
