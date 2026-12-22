// Trades the private API key for a short-lived link that starts one voice call.
// Real spending limits (calls per day, minutes per call) live on the agent
// itself: see voice/setup.mjs. The checks here only stop casual abuse.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_STARTS = 5;
const starts = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (starts.size > 1000) starts.clear();
  const recent = (starts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  starts.set(ip, recent);
  return recent.length > MAX_STARTS;
}

export async function POST(request: Request) {
  const key = process.env.ELEVENLABS_API_KEY;
  const agent = process.env.ELEVENLABS_AGENT_ID;
  if (!key || !agent) return Response.json({ error: "not configured" }, { status: 503 });

  const origin = request.headers.get("origin");
  if (!origin || new URL(origin).host !== request.headers.get("host")) {
    return Response.json({ error: "wrong origin" }, { status: 403 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (tooMany(ip)) return Response.json({ error: "too many calls" }, { status: 429 });

  const reply = await fetch(
    `https://api.elevenlabs.io/v1/convai/conversation/get-signed-url?agent_id=${encodeURIComponent(agent)}`,
    { headers: { "xi-api-key": key }, cache: "no-store" },
  ).catch(() => null);
  if (!reply?.ok) return Response.json({ error: "unavailable" }, { status: 502 });

  const { signed_url: signedUrl } = await reply.json();
  return Response.json({ signedUrl }, { headers: { "cache-control": "no-store" } });
}
