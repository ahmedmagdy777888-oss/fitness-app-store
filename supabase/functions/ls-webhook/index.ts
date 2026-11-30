// M8: Polar subscription webhook -> public.entitlements
// (function keeps the name ls-webhook so the deployed URL stays the same)
// Public endpoint (JWT verification OFF in the dashboard). Calls are
// authenticated with Standard Webhooks: HMAC-SHA256 over "{id}.{timestamp}.{body}".
import { createClient } from "npm:@supabase/supabase-js@2.45.0";

const SECRET = Deno.env.get("POLAR_WEBHOOK_SECRET") || "";

function b64ToBytes(s: string): Uint8Array {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function bytesToB64(b: ArrayBuffer): string {
  let s = "";
  for (const x of new Uint8Array(b)) s += String.fromCharCode(x);
  return btoa(s);
}
async function sign(keyBytes: Uint8Array, msg: string): Promise<string> {
  const k = await crypto.subtle.importKey("raw", keyBytes, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return bytesToB64(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg)));
}
function safeEq(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
async function verify(id: string, ts: string, sigHeader: string, raw: string): Promise<boolean> {
  if (!SECRET || !id || !ts || !sigHeader) return false;
  const age = Math.abs(Date.now() / 1000 - Number(ts));
  if (!isFinite(age) || age > 300) return false;
  const msg = `${id}.${ts}.${raw}`;
  const keys: Uint8Array[] = [];
  // Standard Webhooks key (secrets created after 2026-09-08): base64 part of whsec_...
  try { keys.push(b64ToBytes(SECRET.replace(/^whsec_/, ""))); } catch (_) { /* ignore */ }
  // Older Polar scheme: UTF-8 bytes of the whole secret string
  keys.push(new TextEncoder().encode(SECRET));
  const given = sigHeader.split(" ").map((p) => p.split(",")[1] || "").filter(Boolean);
  for (const k of keys) {
    const expected = await sign(k, msg);
    if (given.some((g) => safeEq(g, expected))) return true;
  }
  return false;
}

function mapStatus(s: string, cancelAtEnd: boolean): string {
  if (s === "active" || s === "trialing") return cancelAtEnd ? "cancelled" : "active";
  if (s === "past_due") return "past_due";
  return "expired";
}

const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("method", { status: 405 });
  const raw = await req.text();
  const ok = await verify(
    req.headers.get("webhook-id") || "",
    req.headers.get("webhook-timestamp") || "",
    req.headers.get("webhook-signature") || "",
    raw,
  );
  if (!ok) return new Response("invalid signature", { status: 403 });

  let evt: any;
  try { evt = JSON.parse(raw); } catch (_) { return new Response("bad json", { status: 400 }); }
  const type: string = evt.type || "";
  if (!type.startsWith("subscription.")) return json({ ok: true, ignored: type });

  const d = evt.data || {};
  const md = d.metadata || {};
  const userId: string | null =
    md.reference_id || md.user_id || (d.customer && d.customer.external_id) || null;
  const subId = String(d.id || "");
  const ended = type === "subscription.revoked";
  const row = {
    plan: "pro",
    status: ended ? "expired" : mapStatus(String(d.status || ""), !!d.cancel_at_period_end),
    provider: "polar",
    ls_customer_id: d.customer_id != null ? String(d.customer_id) : null,
    ls_subscription_id: subId || null,
    ls_order_id: null,
    current_period_end: d.current_period_end || d.ends_at || null,
    updated_at: new Date().toISOString(),
  };

  const sb = createClient(
    Deno.env.get("SUPABASE_URL") || "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "",
  );

  let q;
  if (userId && /^[0-9a-f-]{36}$/i.test(userId)) {
    q = sb.from("entitlements").upsert({ ...row, user_id: userId }, { onConflict: "user_id" });
  } else if (subId) {
    q = sb.from("entitlements").update(row).eq("ls_subscription_id", subId);
  } else {
    return json({ error: "no user reference" }, 422);
  }
  const { error } = await q;
  if (error) return json({ error: error.message }, 500);
  return json({ ok: true, event: type, status: row.status });
});
