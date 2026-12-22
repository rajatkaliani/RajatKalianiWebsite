"use client";

export function PlayGame() {
  return (
    <button
      type="button"
      className="link"
      onClick={() => window.dispatchEvent(new Event("open-game"))}
    >
      Play it
    </button>
  );
}
