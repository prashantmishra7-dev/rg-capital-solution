import { useId } from "react";

/** Illustrated chat assistant: a young woman with a headset and laptop. Decorative; the button around it carries the label. */
export function AssistantAvatar({ size = 52 }: { size?: number }) {
  const id = useId();
  const ref = (name: string) => `${id}-${name}`;
  const url = (name: string) => `url(#${ref(name)})`;
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false" className="assistant-avatar">
      <defs>
        <clipPath id={ref("clip")}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
        <radialGradient id={ref("bg")} cx="50%" cy="35%" r="70%">
          <stop offset="0" stopColor="#F2FBF9" />
          <stop offset="1" stopColor="#C9E6F2" />
        </radialGradient>
        <linearGradient id={ref("hair")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#43291A" />
          <stop offset="1" stopColor="#1F130C" />
        </linearGradient>
        <linearGradient id={ref("skin")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F7D2B3" />
          <stop offset="1" stopColor="#EAB58E" />
        </linearGradient>
        <linearGradient id={ref("top")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14A893" />
          <stop offset="1" stopColor="#0A6E61" />
        </linearGradient>
        <linearGradient id={ref("laptop")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#EEF2F7" />
          <stop offset="1" stopColor="#B4C0CF" />
        </linearGradient>
      </defs>
      <g clipPath={url("clip")}>
        <rect width="64" height="64" fill={url("bg")} />
        <circle cx="50" cy="14" r="9" fill="#FFFFFF" opacity="0.45" />
        {/* hair behind the shoulders */}
        <path d="M16.5 33c0-12 7-20.5 15.5-20.5S47.5 21 47.5 33v15.5c0 3.5-2.6 5.5-5.6 5.5H22.1c-3 0-5.6-2-5.6-5.5z" fill={url("hair")} />
        <rect x="28.4" y="36.5" width="7.2" height="8.5" rx="2.4" fill="#E2A77D" />
        {/* shoulders and top */}
        <path d="M9.5 66c0-12.6 9.8-21 22.5-21s22.5 8.4 22.5 21z" fill={url("top")} />
        <path d="M26.2 45.4 32 51.6l5.8-6.2" fill="none" stroke="#F2FBF9" strokeWidth="1.7" strokeLinejoin="round" />
        {/* face */}
        <ellipse cx="32" cy="28.8" rx="9.4" ry="10.8" fill={url("skin")} />
        <path d="M22.3 27.6c.4-8.6 4.8-13 10.1-13 5.7 0 9.5 3.9 10.2 11-5.4-.6-10-3.2-12.6-6.8-1.4 4-4.1 7.2-7.7 8.8z" fill={url("hair")} />
        <path d="M30.1 17.4c-2.6 1.2-4.6 3.6-5.6 6.6" fill="none" stroke="#7A4D31" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
        <path d="M26.6 26.9q1.8-1.1 3.6-.1M33.8 26.8q1.8-1 3.6.1" fill="none" stroke="#3A2416" strokeWidth="0.8" strokeLinecap="round" />
        <ellipse cx="28.4" cy="29.6" rx="1.05" ry="1.3" fill="#2B1A10" />
        <ellipse cx="35.6" cy="29.6" rx="1.05" ry="1.3" fill="#2B1A10" />
        <circle cx="28.75" cy="29.2" r="0.35" fill="#FFFFFF" />
        <circle cx="35.95" cy="29.2" r="0.35" fill="#FFFFFF" />
        <circle cx="26" cy="33" r="1.9" fill="#F0877A" opacity="0.3" />
        <circle cx="38" cy="33" r="1.9" fill="#F0877A" opacity="0.3" />
        <path d="M31.6 31.4q.4 1.4 1.1 1.3" fill="none" stroke="#C98A63" strokeWidth="0.7" strokeLinecap="round" />
        <path d="M29.2 34.4q2.8 2.3 5.6 0" fill="none" stroke="#B5523F" strokeWidth="1.2" strokeLinecap="round" />
        {/* headset */}
        <path d="M21.2 29.2a10.8 10.8 0 0 1 21.6 0" fill="none" stroke="#102A43" strokeWidth="1.9" strokeLinecap="round" />
        <rect x="19.2" y="26.8" width="4" height="6.8" rx="2" fill="#102A43" />
        <rect x="40.8" y="26.8" width="4" height="6.8" rx="2" fill="#102A43" />
        <rect x="20.2" y="28.4" width="1.2" height="3.6" rx="0.6" fill="#2DD4BF" />
        <path d="M22.4 33.4q1.2 4.2 6.5 4.3" fill="none" stroke="#102A43" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="29.2" cy="37.7" r="1.1" fill="#102A43" />
        {/* laptop */}
        <rect x="16.5" y="49.5" width="31" height="16" rx="2.4" fill={url("laptop")} />
        <rect x="16.5" y="49.5" width="31" height="16" rx="2.4" fill="none" stroke="#8B9AAE" strokeWidth="0.9" />
        <circle cx="32" cy="57" r="3.2" fill="#2DD4BF" opacity="0.25" />
        <circle cx="32" cy="57" r="1.7" fill="#0F9D8A" />
      </g>
    </svg>
  );
}
