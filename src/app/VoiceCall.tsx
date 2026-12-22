"use client";

import {
  ConversationProvider,
  useConversationControls,
  useConversationInput,
  useConversationMode,
  useConversationStatus,
} from "@elevenlabs/react";
import { useEffect, useRef, useState } from "react";

export default function VoiceCall({ onClose }: { onClose: () => void }) {
  return (
    <ConversationProvider>
      <Call onClose={onClose} />
    </ConversationProvider>
  );
}

function Call({ onClose }: { onClose: () => void }) {
  const { startSession, endSession } = useConversationControls();
  const { status } = useConversationStatus();
  const { isSpeaking } = useConversationMode();
  const { isMuted, setMuted } = useConversationInput();
  const [problem, setProblem] = useState("");
  const [caption, setCaption] = useState("");
  const started = useRef(false);
  const closed = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (async () => {
      try {
        const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
        mic.getTracks().forEach((track) => track.stop());
      } catch {
        setProblem("I need your microphone to talk. Allow it in your browser and try again.");
        return;
      }
      const reply = await fetch("/api/voice", { method: "POST" }).catch(() => null);
      if (!reply?.ok) {
        setProblem(
          reply?.status === 429
            ? "That’s a lot of calls. Try again in a few minutes, or email me."
            : "The voice line is down right now. Email me instead.",
        );
        return;
      }
      const { signedUrl } = await reply.json();
      if (closed.current) return;
      startSession({
        signedUrl,
        onMessage: ({ message, source }) => {
          if (source === "ai") setCaption(message);
        },
        onError: () => setProblem("The call dropped. Try again, or email me."),
      });
    })();
  }, [startSession]);

  const hangUp = () => {
    closed.current = true;
    endSession();
    onClose();
  };

  const live = status === "connected";
  const state = problem
    ? problem
    : live
      ? isMuted
        ? "Muted"
        : isSpeaking
          ? "Talking"
          : "Listening"
      : caption
        ? "Call ended"
        : "Connecting";

  return (
    <div className="call" role="group" aria-label="Voice call with Rajat’s AI">
      <p role="status">{state}</p>
      {caption && <p className="caption">{caption}</p>}
      <p>
        {live && (
          <button type="button" className="link" onClick={() => setMuted(!isMuted)}>
            {isMuted ? "Unmute" : "Mute"}
          </button>
        )}
        <button type="button" className="link" onClick={hangUp}>
          {live ? "Hang up" : "Close"}
        </button>
      </p>
    </div>
  );
}
