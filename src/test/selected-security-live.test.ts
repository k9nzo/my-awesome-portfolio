/// <reference types="node" />
import { describe, expect, it } from "vitest";

const base = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const token = process.env.SECURITY_TEST_TOKEN;
const userId = process.env.SECURITY_TEST_USER_ID;

async function request(path: string, signed = false, method = "GET", body?: unknown) {
  if (!base || !key) throw new Error("Security test configuration missing");
  return fetch(`${base}${path}`, { method, headers: {
    apikey: key,
    ...(signed ? { Authorization: `Bearer ${token}` } : {}),
    "Content-Type": "application/json", Prefer: "return=representation",
  }, ...(body ? { body: JSON.stringify(body) } : {}) });
}

describe.skipIf(!base || !key || !token || !userId)("selected live marketplace security rules", () => {
  it("publishes active listings while keeping inactive listings seller-only", async () => {
    const created = await request("/rest/v1/listings", true, "POST", {
      user_id: userId, title: "Security verification item", price: 1, status: "active",
    });
    expect(created.status).toBe(201);
    const [listing] = await created.json();
    try {
      const visible = await request(`/rest/v1/listings?id=eq.${listing.id}&select=id`);
      expect(await visible.json()).toEqual([{ id: listing.id }]);
      const hidden = await request(`/rest/v1/listings?id=eq.${listing.id}`, true, "PATCH", { status: "inactive" });
      expect(hidden.status).toBe(200);
      const publicRead = await request(`/rest/v1/listings?id=eq.${listing.id}&select=id`);
      expect(publicRead.status).toBe(200);
      expect(await publicRead.json()).toEqual([]);
      const ownerRead = await request(`/rest/v1/listings?id=eq.${listing.id}&select=id`, true);
      expect(await ownerRead.json()).toEqual([{ id: listing.id }]);
    } finally {
      const removed = await request(`/rest/v1/listings?id=eq.${listing.id}`, true, "DELETE");
      expect(removed.status).toBe(200);
    }
  });

  it("denies uploads into another seller's folder", async () => {
    const wrongFolder = `${crypto.randomUUID()}/${crypto.randomUUID()}.png`;
    const response = await fetch(`${base}/storage/v1/object/listing-images/${wrongFolder}`, {
      method: "POST", headers: { apikey: key ?? "", Authorization: `Bearer ${token}`, "Content-Type": "image/png" },
      body: new Uint8Array([137, 80, 78, 71]),
    });
    expect(response.ok).toBe(false);
    const result = await response.json();
    expect(String(result.statusCode)).toBe("403");
  });

  it("allows seller-owned uploads without public file enumeration", async () => {
    const path = `${userId}/${crypto.randomUUID()}.png`;
    const response = await fetch(`${base}/storage/v1/object/listing-images/${path}`, {
      method: "POST", headers: { apikey: key ?? "", Authorization: `Bearer ${token}`, "Content-Type": "image/png" },
      body: new Uint8Array([137, 80, 78, 71]),
    });
    expect(response.ok).toBe(true);
    try {
      const own = await request("/storage/v1/object/list/listing-images", true, "POST", { prefix: userId, limit: 100, search: path.split("/")[1] });
      expect(own.status).toBe(200);
      expect(await own.json()).toHaveLength(1);
      const anonymous = await request("/storage/v1/object/list/listing-images", false, "POST", { prefix: userId, limit: 100, search: path.split("/")[1] });
      expect(anonymous.status).toBe(200);
      expect(await anonymous.json()).toEqual([]);
      const publicImage = await fetch(`${base}/storage/v1/object/public/listing-images/${path}`);
      expect(publicImage.status).toBe(200);
    } finally {
      const removed = await request("/storage/v1/object/listing-images", true, "DELETE", { prefixes: [path] });
      expect(removed.status).toBe(200);
    }
  });
});