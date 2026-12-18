type IconProps = { className?: string };

export function LineIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" className={className}>
      <path d="M12 3C6.9 3 3 6.5 3 10.8c0 2.4 1.2 4.6 3.2 6-.1 1-.5 2.4-1.6 3.6 0 0 2.6-.3 4.5-1.7 1 .2 1.9.4 2.9.4 5.1 0 9-3.6 9-8S17.1 3 12 3z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" className={className}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function ThreadsIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" className={className}>
      <path d="M17.74 11.26c-.1-.05-.2-.09-.3-.13-.18-3.25-1.96-5.11-4.95-5.13h-.04c-1.79 0-3.27.76-4.19 2.15l1.65 1.13c.68-1.04 1.75-1.26 2.54-1.26h.03c.98.01 1.72.29 2.2.84.35.4.58.95.7 1.64-.87-.15-1.82-.19-2.83-.14-2.85.16-4.68 1.82-4.55 4.13.06 1.17.64 2.17 1.63 2.83.84.55 1.92.82 3.04.77 1.48-.08 2.65-.65 3.46-1.69.62-.78 1.01-1.8 1.18-3.07.71.43 1.23.99 1.52 1.67.49 1.15.52 3.03-1.02 4.56-1.34 1.34-2.96 1.92-5.4 1.94-2.71-.02-4.76-.89-6.1-2.59C4.98 13.83 4.35 11.63 4.32 12c.03-2.21.45-4.39 1.55-6.02C7.35 3.77 9.4 2.9 12.44 2.88h.03c3.05.02 5.13.89 6.58 2.74.72.92 1.26 2.07 1.62 3.42l1.94-.52c-.44-1.66-1.12-3.08-2.05-4.25C18.35 2.24 15.75 1.08 12.48 1.06h-.04C9.18 1.08 6.75 2.2 5.15 4.4 3.81 6.24 3.28 8.7 3.25 11.98v.04c.03 3.28.56 5.74 1.9 7.58 1.6 2.2 4.03 3.32 7.29 3.34h.03c2.98-.02 5.09-.79 6.82-2.51 2.28-2.28 2.21-5.14 1.46-6.9-.54-1.27-1.57-2.3-3.01-3.27zm-4.95 4.86c-1.24.07-2.53-.49-2.6-1.68-.05-.89.63-1.88 2.68-2 1.11-.06 2.16.02 3.13.25-.31 2.86-1.77 3.36-3.21 3.43z" />
    </svg>
  );
}
