// Overlays can overlap while the terminal hands off to the game. Restore the
// original scrolling state only after the last overlay releases its lock.
let activeLocks = 0;
let previousOverflow = "";

export function lockPageScroll() {
  if (activeLocks === 0) previousOverflow = document.body.style.overflow;
  activeLocks += 1;
  document.body.style.overflow = "hidden";
  let released = false;

  return () => {
    if (released) return;
    released = true;
    activeLocks -= 1;
    if (activeLocks === 0) document.body.style.overflow = previousOverflow;
  };
}
