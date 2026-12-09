import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { isPublishedPhoto } from "./access.ts";

const headers = { ...corsHeaders, "Cache-Control": "no-store, max-age=0" };
const fail = (status: number) => new Response("Photo unavailable", { status, headers });

// Intentionally public: only photos currently published by the owner are served.
// No signed storage link is issued, so hiding a photo revokes future requests.
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers });
  if (req.method !== "GET") return fail(405);
  const path = new URL(req.url).searchParams.get("path");
  if (!path || !/^[a-zA-Z0-9_-]+\.(jpg|png|webp)$/.test(path)) return fail(400);
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) return fail(503);
  const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  try {
    const [projects, settings] = await Promise.all([
      client.from("portfolio_projects").select("image").eq("active", true),
      client.from("portfolio_settings").select("photo_url").eq("id", "main").maybeSingle(),
    ]);
    if (projects.error || settings.error) return fail(503);
    if (!isPublishedPhoto(path, [...(projects.data ?? []).map(project => project.image), settings.data?.photo_url ?? null])) return fail(404);
    const { data, error } = await client.storage.from("portfolio-photos").download(path);
    if (error || !data) return fail(404);
    return new Response(data, { headers: { ...headers, "Content-Type": data.type, "X-Content-Type-Options": "nosniff" } });
  } catch { return fail(503); }
});