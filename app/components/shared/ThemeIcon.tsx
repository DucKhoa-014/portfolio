type ThemeIconProps = {
  logo: string;
  className?: string;
};

export default function ThemeIcon({
  logo,
  className = "w-10 h-10",
}: ThemeIconProps) {
  if (logo.includes("vpbank")) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M16 20l16 26 16-26"
          stroke="currentColor"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="21" r="4.5" fill="currentColor" opacity="0.85" />
      </svg>
    );
  }

  if (logo.includes("incubator")) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="26"
          r="11.5"
          stroke="currentColor"
          strokeWidth="3.2"
        />
        <path
          d="M25.5 42.5h13M28 48h8"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (logo.includes("gsc")) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M46 18C29 18 18 28 18 45c17 0 28-10 28-27Z"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M18 45l17-17"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.8"
        />
      </svg>
    );
  }

  if (logo.includes("noshow")) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect
          x="13"
          y="16"
          width="38"
          height="35"
          rx="6"
          stroke="currentColor"
          strokeWidth="3.2"
        />
        <path
          d="M22 11v9M42 11v9M13 26.5h38"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M24.5 38.5l5.5 5.5 10.5-10.5"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (logo.includes("sales")) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect
          x="14"
          y="34"
          width="9"
          height="16"
          rx="2.2"
          fill="currentColor"
          opacity="0.55"
        />
        <rect
          x="27.5"
          y="24"
          width="9"
          height="26"
          rx="2.2"
          fill="currentColor"
          opacity="0.78"
        />
        <rect
          x="41"
          y="14"
          width="9"
          height="36"
          rx="2.2"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (logo.includes("stackoverflow")) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M17 38v12h30V38"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.55"
        />
        <path
          d="M23 42.5h18M24 34.5l17.5 3.6M26.5 26.5l16.2 7.5M31 19l13.8 11.4"
          stroke="currentColor"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return null;
}
