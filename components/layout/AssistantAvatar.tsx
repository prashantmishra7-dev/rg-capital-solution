import { useId } from "react";

/** Illustrated chat assistant: a young woman with a headset and laptop. Decorative; the button around it carries the label. */
export function AssistantAvatar({ size = 52 }: { size?: number }) {
  const clip = useId();
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false" className="assistant-avatar">
      <defs>
        <clipPath id={clip}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="64" height="64" fill="#E6F5F2" />
        <path d="M17.5 31c0-10.5 6.4-18 14.5-18s14.5 7.5 14.5 18v16h-29z" fill="#2B1D16" />
        <rect x="28.6" y="36" width="6.8" height="8" rx="2" fill="#DFA67C" />
        <path d="M11 66c0-13 9.4-21.5 21-21.5S53 53 53 66z" fill="#0B7A6B" />
        <path d="M26.5 45.2 32 51l5.5-5.8" fill="none" stroke="#E6F5F2" strokeWidth="1.6" strokeLinejoin="round" />
        <ellipse cx="32" cy="28.6" rx="9.2" ry="10.6" fill="#F1C19A" />
        <path d="M22.6 27.4c.7-8.2 5-12.2 10-12.2 5.4 0 9 3.6 9.9 10.3-5.3-.7-9.8-3.2-12.3-6.5-1.4 3.8-4 6.8-7.6 8.4z" fill="#2B1D16" />
        <circle cx="28.4" cy="29.4" r="1.15" fill="#2B1D16" />
        <circle cx="35.6" cy="29.4" r="1.15" fill="#2B1D16" />
        <path d="M29 33.6q3 2.5 6 0" fill="none" stroke="#9A4F3A" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M21.4 29a10.6 10.6 0 0 1 21.2 0" fill="none" stroke="#102A43" strokeWidth="1.9" />
        <rect x="19.4" y="27" width="3.8" height="6.4" rx="1.9" fill="#102A43" />
        <rect x="40.8" y="27" width="3.8" height="6.4" rx="1.9" fill="#102A43" />
        <path d="M22.4 33.2q1.2 4 6.4 4.1" fill="none" stroke="#102A43" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="17.5" y="50.5" width="29" height="15" rx="2.2" fill="#CBD5E1" />
        <rect x="17.5" y="50.5" width="29" height="15" rx="2.2" fill="none" stroke="#94A3B8" strokeWidth="1" />
        <circle cx="32" cy="57.5" r="2" fill="#F7F9FC" />
      </g>
    </svg>
  );
}
