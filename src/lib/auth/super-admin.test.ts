import { describe, expect, it } from "vitest";
import { isSuperAdmin } from "./super-admin";

const user = (email: string, providers: string[]) =>
  ({
    email,
    app_metadata: { provider: providers[0], providers },
    identities: providers.map((provider) => ({ provider })),
  }) as never;

describe("isSuperAdmin", () => {
  it("accepts allowlisted Google sign-in", () => {
    expect(isSuperAdmin(user("meeetcreations@gmail.com", ["google"]))).toBe(true);
    expect(isSuperAdmin(user("Meeet.CHD@gmail.com", ["google"]))).toBe(true);
  });
  it("rejects allowlisted email via password signup (impersonation)", () => {
    expect(isSuperAdmin(user("meeetcreations@gmail.com", ["email"]))).toBe(false);
  });
  it("rejects other Google users", () => {
    expect(isSuperAdmin(user("client@example.com", ["google"]))).toBe(false);
  });
  it("rejects null", () => {
    expect(isSuperAdmin(null)).toBe(false);
  });
});
