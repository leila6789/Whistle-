/** Compressed full court. League materials disagree on the exact feet; the drawing is a diagram, not a survey. */
export function UnrivaledCourt() {
  return (
    <figure className="shrink-0">
      <svg
        viewBox="0 0 500 280"
        className="h-auto w-full max-w-md border border-[#1c140c] bg-[#c9854a]"
        role="img"
        aria-label="Compressed full court with a basket at each end, used for Unrivaled 3-on-3."
      >
        <rect x="10" y="10" width="480" height="260" fill="none" stroke="#f4efe4" strokeWidth="3" />
        <line x1="250" y1="10" x2="250" y2="270" stroke="#f4efe4" strokeWidth="3" />
        <circle cx="250" cy="140" r="36" fill="none" stroke="#f4efe4" strokeWidth="3" />
        <rect x="10" y="80" width="90" height="120" fill="none" stroke="#f4efe4" strokeWidth="3" />
        <rect x="400" y="80" width="90" height="120" fill="none" stroke="#f4efe4" strokeWidth="3" />
        <circle cx="55" cy="140" r="8" fill="none" stroke="#f4efe4" strokeWidth="3" />
        <circle cx="445" cy="140" r="8" fill="none" stroke="#f4efe4" strokeWidth="3" />
        <path d="M10 40 A150 150 0 0 1 10 240" fill="none" stroke="#f4efe4" strokeWidth="3" />
        <path d="M490 40 A150 150 0 0 0 490 240" fill="none" stroke="#f4efe4" strokeWidth="3" />
        <circle cx="145" cy="95" r="7" fill="#1c140c" />
        <circle cx="175" cy="140" r="7" fill="#1c140c" />
        <circle cx="145" cy="185" r="7" fill="#1c140c" />
        <circle cx="355" cy="95" r="7" fill="none" stroke="#1c140c" strokeWidth="3" />
        <circle cx="325" cy="140" r="7" fill="none" stroke="#1c140c" strokeWidth="3" />
        <circle cx="355" cy="185" r="7" fill="none" stroke="#1c140c" strokeWidth="3" />
      </svg>
      <figcaption className="mt-1 text-xs leading-4 text-[#1c140c]/70">
        Three on a side, full court, a basket at each end. Not the Olympic half-court 3x3.
      </figcaption>
    </figure>
  );
}
