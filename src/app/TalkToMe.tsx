"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

// The voice SDK only downloads when someone starts a call.
const VoiceCall = dynamic(() => import("./VoiceCall"), {
  ssr: false,
  loading: () => <p role="status">Connecting</p>,
});

export function TalkToMe() {
  const [open, setOpen] = useState(false);
  if (open) return <VoiceCall onClose={() => setOpen(false)} />;
  return (
    <p>
      <button type="button" className="link" onClick={() => setOpen(true)}>
        Talk to my AI
      </button>{" "}
      <span className="aside">
        It’s a clone of my voice that can answer questions about my work. Uses your mic.
      </span>
    </p>
  );
}
