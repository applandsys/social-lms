import type { BrowserKind } from "@/lib/dashboard/types";

/**
 * Simplified browser marks.
 *
 * These are deliberately reduced approximations rather than the official
 * logos — recognisable at 18px without shipping trademarked artwork.
 */
export function BrowserGlyph({ kind, className }: { kind: BrowserKind; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    className,
    "aria-hidden": true as const,
  };

  switch (kind) {
    case "chrome":
      return (
        <svg {...common}>
          <path d="M12 12 L1 12 A11 11 0 0 1 17.5 2.47 Z" fill="#ea4335" />
          <path d="M12 12 L17.5 2.47 A11 11 0 0 1 17.5 21.53 Z" fill="#fbbc05" />
          <path d="M12 12 L17.5 21.53 A11 11 0 0 1 1 12 Z" fill="#34a853" />
          <circle cx="12" cy="12" r="5.6" fill="#fff" />
          <circle cx="12" cy="12" r="4.3" fill="#4285f4" />
        </svg>
      );

    case "firefox":
      return (
        <svg {...common}>
          <defs>
            <radialGradient id="ff-glyph" cx="35%" cy="20%" r="85%">
              <stop offset="0%" stopColor="#ffbd4f" />
              <stop offset="55%" stopColor="#ff7139" />
              <stop offset="100%" stopColor="#d92b21" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="11" fill="url(#ff-glyph)" />
          <path
            d="M12 4.2c-3.6 0-6.4 2.5-6.4 5.9 0 3.9 3.1 6.4 6.9 6.4 2.2 0 3.9-.8 4.9-2.1-1.3.8-2.8 1.1-4.3 1.1-2.9 0-5-1.7-5-4.1 0-2.2 1.8-3.8 4.2-3.8 1.1 0 2 .3 2.7.8-.6-2.4-1.6-4.2-3-4.2z"
            fill="#fff"
            opacity="0.92"
          />
        </svg>
      );

    case "edge":
      return (
        <svg {...common}>
          <defs>
            <linearGradient id="edge-glyph" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#0f8dcc" />
              <stop offset="100%" stopColor="#35c1b4" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="11" fill="url(#edge-glyph)" />
          <path
            d="M4.4 9.6C6 5.6 9.6 3.2 13.4 3.8c3.3.5 5.6 2.9 5.9 5.8H10c-2.4 0-4.4 1.4-5.6 3.6-.3-1.2-.3-2.5 0-3.6z"
            fill="#fff"
            opacity="0.9"
          />
        </svg>
      );

    case "safari":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="11" fill="#3b9df8" />
          <circle cx="12" cy="12" r="8.4" fill="#fff" />
          <path d="M16.2 7.8 10.6 10.6 7.8 16.2 13.4 13.4 Z" fill="#f43f5e" />
          <path d="M13.4 13.4 7.8 16.2 10.6 10.6 Z" fill="#d1d5db" />
        </svg>
      );

    default:
      return (
        <svg {...common} fill="none" stroke="#9aa3af" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19M12 2.5c2.6 2.6 2.6 16.4 0 19-2.6-2.6-2.6-16.4 0-19z" />
        </svg>
      );
  }
}
