/// <reference types="node" />
import { describe, expect, it } from "vitest";

const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const token = process.env.PRIVACY_TEST_TOKEN;
const userId = process.env.PRIVACY_TEST_USER_ID;
const request = async (path: string, signedIn = false, body?: unknown) => {
  if (!url || !key) throw new Error("Privacy test configuration missing");
  return fetch(`${url}/rest/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers: { apikey: key, ...(signedIn && token ? { Authorization: `Bearer ${token}` } : {}), "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
};

describe.skipIf(!url || !key || !token || !userId)("live profile privacy", () => {
  it("denies anonymous full-profile access", async () => {
    const response = await request("profiles?select=*");
    expect([401, 403]).toContain(response.status);
  });
  it("returns only the signed-in user's full profile", async () => {
    const response = await request("profiles?select=*", true);
    expect(response.status).toBe(200);
    const rows = await response.json();
    expect(rows).toHaveLength(1);
    expect(rows[0].id).toBe(userId);
  });
  it("shares only identity and display name through the name function", async () => {
    const response = await request("rpc/get_marketplace_names", true, { profile_ids: [userId] });
    expect(response.status).toBe(200);
    const rows = await response.json();
    expect(rows).toHaveLength(1);
    expect(Object.keys(rows[0]).sort()).toEqual(["display_name", "id"]);
  });
});
