type IconProps = { size?: number; className?: string };

export function InstagramIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.35" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YoutubeIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M2.5 12s0-3.4.3-5.1a3.6 3.6 0 0 1 2.4-2.6c1.7-.4 6.8-.5 6.8-.5s5.1.1 6.8.5a3.6 3.6 0 0 1 2.4 2.6c.3 1.7.3 5.1.3 5.1s0 3.4-.3 5.1a3.6 3.6 0 0 1-2.4 2.6c-1.7.4-6.8.5-6.8.5s-5.1-.1-6.8-.5a3.6 3.6 0 0 1-2.4-2.6c-.3-1.7-.3-5.1-.3-5.1Z" />
      <path d="m10.5 9.8 4.5 2.2-4.5 2.2z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 2.1.55 4.14 1.6 5.95L2 22l4.35-1.14a9.84 9.84 0 0 0 5.7 1.8h.01c5.46 0 9.89-4.45 9.89-9.9 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.02h-.01a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-2.44.64.65-2.38-.2-.31a8.03 8.03 0 0 1-1.26-4.3c0-4.5 3.67-8.16 8.17-8.16a8.12 8.12 0 0 1 5.77 2.4 8.1 8.1 0 0 1 2.39 5.77c0 4.5-3.66 8.15-8.14 8.15Zm4.46-6.1c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.17.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.5.11-.11.25-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.43-.06-.12-.55-1.32-.75-1.8-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.43.06-.66.31-.22.24-.86.85-.86 2.06 0 1.21.88 2.38 1 2.55.12.16 1.73 2.64 4.19 3.7.59.26 1.05.41 1.4.52.6.19 1.14.16 1.57.1.48-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}
