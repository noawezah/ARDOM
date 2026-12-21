import Link from "next/link";

export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 64 64" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse
          key={a}
          cx="32"
          cy="17"
          rx="12.8"
          ry="17"
          transform={"rotate(" + a + " 32 32)"}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label="ARDOM, pagina principală">
      <Mark />
      ardom
    </Link>
  );
}

export function Star({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={"star " + className}
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="m32 0 6 19 17-11-10 18 19 6-19 6 10 18-17-11-6 19-6-19L9 56l10-18L0 32l19-6L9 8l17 11Z" />
    </svg>
  );
}

export function Snow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={"snow " + className}
      viewBox="0 0 80 80"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3.3"
      aria-hidden="true"
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path
          key={angle}
          transform={"rotate(" + angle + " 40 40)"}
          d="M40 40V4m-9 7 9 9 9-9M29 22l11 9 11-9"
        />
      ))}
    </svg>
  );
}
