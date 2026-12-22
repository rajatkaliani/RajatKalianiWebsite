# rajatkaliani.vercel.app

My personal site. One page, Next.js.

    npm install
    npm run dev

All the text is in `src/app/page.tsx`. The driving game is in `src/app/CarGame.tsx`.

## Voice AI

"Talk to my AI" shows up once `ELEVENLABS_API_KEY` and `ELEVENLABS_AGENT_ID` are set
at build time. Without them the site works normally and the button is hidden.

1. Clone your voice in ElevenLabs and copy its voice ID.
2. Put `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID` in `.env.local` (git ignores it).
3. Run `node --env-file=.env.local voice/setup.mjs` and save the agent ID it prints.
4. Add the API key and agent ID to the Vercel project, then redeploy.

What it knows and how it talks is in `voice/prompt.md`. Change it, then run step 3 again.
Call limits are in `voice/setup.mjs`.
