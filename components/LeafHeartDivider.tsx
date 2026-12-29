interface LeafHeartDividerProps {
  className?: string;
}

/** Decorative gold leaf-and-heart divider shared across invitation sections. */
export function LeafHeartDivider({
  className = "w-24 h-5 text-primary",
}: LeafHeartDividerProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 20"
      fill="none"
      aria-hidden="true"
    >
      <line
        x1="6"
        y1="10"
        x2="42"
        y2="10"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M48 10C51 6 54 6 56 10C54 14 51 14 48 10Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M60 14.5C60 14.5 55.5 11.2 55.5 8.5C55.5 7 56.7 6 58 6C59 6 59.7 6.6 60 7.4C60.3 6.6 61 6 62 6C63.3 6 64.5 7 64.5 8.5C64.5 11.2 60 14.5 60 14.5Z"
        fill="currentColor"
      />
      <path
        d="M72 10C69 6 66 6 64 10C66 14 69 14 72 10Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <line
        x1="78"
        y1="10"
        x2="114"
        y2="10"
        stroke="currentColor"
        strokeWidth="0.9"
      />
    </svg>
  );
}
