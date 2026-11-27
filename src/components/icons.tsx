type IconProps = { className?: string };

export function PawIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <ellipse cx="6" cy="9" rx="2.2" ry="2.8" />
      <ellipse cx="10" cy="5.5" rx="2.2" ry="2.8" />
      <ellipse cx="14" cy="5.5" rx="2.2" ry="2.8" />
      <ellipse cx="18" cy="9" rx="2.2" ry="2.8" />
      <path d="M12 11c-3.5 0-6.5 4-6.5 6.5 0 2 1.6 3 3.3 3 1.3 0 2.1-.7 3.2-.7s1.9.7 3.2.7c1.7 0 3.3-1 3.3-3C18.5 15 15.5 11 12 11z" />
    </svg>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" strokeWidth={2.2} {...stroke}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" strokeWidth={2.2} {...stroke}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function CrossIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" strokeWidth={2.2} {...stroke}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function ArrowLeftIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" strokeWidth={2.2} {...stroke}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" strokeWidth={2} {...stroke}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

export function HomeIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" strokeWidth={2} {...stroke}>
      <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
    </svg>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" strokeWidth={2} {...stroke}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}

export function PuppyIllustration({ className }: IconProps) {
  return (
    <svg role="img" aria-label="Illustration of a puppy" className={className} viewBox="0 0 120 120" strokeWidth={3} {...stroke}>
      <path d="M36 44c-11-5-20 6-18 22 2 12 9 17 15 12" />
      <path d="M84 44c11-5 20 6 18 22-2 12-9 17-15 12" />
      <path d="M34 52c3-18 49-18 52 0 6 24-2 44-26 44S28 76 34 52z" />
      <circle cx="48" cy="60" r="3.2" fill="currentColor" />
      <circle cx="72" cy="60" r="3.2" fill="currentColor" />
      <path d="M54 71h12l-6 6z" fill="currentColor" />
      <path d="M60 77v3c0 4-6 6-9 3M60 80c0 4 6 6 9 3" />
    </svg>
  );
}

export function KittenIllustration({ className }: IconProps) {
  return (
    <svg role="img" aria-label="Illustration of a kitten" className={className} viewBox="0 0 120 120" strokeWidth={3} {...stroke}>
      <path d="M30 54 31 22l22 17M90 54 89 22 67 39" />
      <path d="M30 54c0-12 12-17 30-17s30 5 30 17c4 26-8 40-30 40S26 80 30 54z" />
      <path d="M44 60c2-3 6-3 8 0M68 60c2-3 6-3 8 0" />
      <path d="M56 70h8l-4 4z" fill="currentColor" />
      <path d="M60 74c0 4-5 5-7 2M60 74c0 4 5 5 7 2" />
      <path d="M20 66l20 3M20 76l20-2M100 66l-20 3M100 76l-20-2" />
    </svg>
  );
}
