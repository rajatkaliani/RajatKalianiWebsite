"use client";

import { useState } from "react";

// The city film and interactive shell are opt-in, below the professional work.
// Mounting the player on expansion keeps the video off the initial page load.
export function IntroTerminal() {
  const [expanded, setExpanded] = useState(false);
  return (
    <details
      className="ag-personal ag-more"
      onToggle={(event) => setExpanded(event.currentTarget.open)}
    >
      <summary>
        Outside of work <span>A city view &amp; a little code</span>
      </summary>
      {expanded && (
        <div className="ag-personal-content">
          <video
            controls
            muted
            playsInline
            preload="metadata"
            aria-label="City flythrough video"
          >
            <source src="/city.mp4" type="video/mp4" />
          </video>
          <div>
            <h2>A different view.</h2>
            <p>
              I like exploring new places and capturing them with a drone. This
              is one of those views.
            </p>
            <p>
              There’s also an interactive terminal here, with a small driving
              game tucked inside. Try <code>/game</code>.
            </p>
            <button
              className="ag-text-button"
              onClick={() =>
                window.dispatchEvent(new Event("ag:open-terminal"))
              }
            >
              Open the terminal ↗
            </button>
          </div>
        </div>
      )}
    </details>
  );
}
