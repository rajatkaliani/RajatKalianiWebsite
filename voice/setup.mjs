// Creates or updates the voice agent from voice/prompt.md.
//
//   node --env-file=.env.local voice/setup.mjs
//
// Needs ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID. Also set ELEVENLABS_AGENT_ID
// to update the agent you already made instead of creating another one.
import { readFile } from "node:fs/promises";

const { ELEVENLABS_API_KEY: key, ELEVENLABS_VOICE_ID: voice, ELEVENLABS_AGENT_ID: agent } = process.env;
if (!key || !voice) {
  console.error("Set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID in .env.local first.");
  process.exit(1);
}

const prompt = await readFile(new URL("./prompt.md", import.meta.url), "utf8");
const body = {
  name: "Rajat's website",
  conversation_config: {
    agent: {
      first_message: "Hey, I'm Rajat's AI. It's his voice, but not really him. What do you want to know?",
      language: "en",
      prompt: { prompt, llm: "claude-haiku-5-5", temperature: 0.4 },
    },
    tts: { voice_id: voice },
    conversation: { max_duration_seconds: 180 },
  },
  platform_settings: {
    auth: { enable_auth: true },
    // The most this can cost in a day is 20 calls of 3 minutes each.
    call_limits: { agent_concurrency_limit: 2, daily_limit: 20, bursting_enabled: false },
  },
};

const reply = await fetch(
  `https://api.elevenlabs.io/v1/convai/agents/${agent ? encodeURIComponent(agent) : "create"}`,
  {
    method: agent ? "PATCH" : "POST",
    headers: { "xi-api-key": key, "content-type": "application/json" },
    body: JSON.stringify(body),
  },
);
if (!reply.ok) {
  console.error(`ElevenLabs said ${reply.status}:`, await reply.text());
  process.exit(1);
}
const { agent_id: id } = await reply.json();
console.log(agent ? `Updated ${id}` : `Created. Add this to .env.local and Vercel:\nELEVENLABS_AGENT_ID=${id}`);
