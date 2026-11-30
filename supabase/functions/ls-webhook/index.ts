// M8: Lemon Squeezy subscription webhook -> public.entitlements
// Public endpoint (JWT verification OFF in the dashboard); calls are
// authenticated by the X-Signature HMAC-SHA256 of the raw body.
import { createClient } from "npm:@supabase/supabase-js@2.45.0";

const SECRET = Deno.env.get("LS_WEBHOOK_SECRET") || "";

async function hmacHex(key: string, msg: string): Promise<string> {
  const k = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("method", { status: 405 });
  const raw = await req.text();
  const sig = req.headers.get("x-signature") || "";
  const digest = SECRET ? await hmacHex(SECRET, raw) : "";
  if (!SECRET || sig !== digest) return new Response("invalid signature", { status: 403 });

  let evt;
  try { evt = JSON.parse(raw); } catch (_) { return new Response("bad json", { status: 400 }); }
  const name = (evt.meta && evt.meta.event_name) || "";
  if (!name.startsWith("subscription_")) {
    return new Response(JSON.stringify({ ok: true, ignored: name }), {
      headers: { "content-type": "application/json" },
    });
  }

  const attrs = (evt.data && evt.data.attributes) || {};
  const userId = (evt.meta && evt.meta.custom_data && evt.meta.custom_data.user_id) || null;
  const subId = String((evt.data && evt.data.id) || "");
  const row = {
    plan: "pro",
    status: String(attrs.status || "expired"),
    provider: "lemonsqueezy",
    ls_customer_id: attrs.customer_id != null ? String(attrs.customer_id) : null,
    ls_subscription_id: subId || null,
    ls_order_id: attrs.order_id != null ? String(attrs.order_id) : null,
    current_period_end: attrs.renews_at || attrs.ends_at || null,
    updated_at: new Date().toISOString(),
  };

  const sb = createClient(
    Deno.env.get("SUPABASE_URL") || "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || ""
  );

  let q;
  if (userId) {
    q = sb.from("entitlements").upsert({ ...row, user_id: userId }, { onConflict: "user_id" });
  } else if (subId) {
    q = sb.from("entitlements").update(row).eq("ls_subscription_id", subId);
  } else {
    return new Response("no user reference", { status: 422 });
  }
  const { error } = await q;
  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  return new Response(JSON.stringify({ ok: true, event: name, status: row.status }), {
    headers: { "content-type": "application/json" },
  });
});
