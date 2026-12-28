type faviconType = {
  domain: string;
  alt: string;
};

const iconClass = "inline-block w-[18px] h-[18px] mr-1.5 flex-shrink-0";

export default function Favicon({ domain = "" }: faviconType) {
  const url = domain.toLowerCase();

  // Python (pandas)
  if (url.includes("pandas.pydata.org") || url.includes("python.org")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path
          fill="#3776AB"
          d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v2.6h4v.8H6.5S3 6.8 3 12c0 5.2 2.4 5 2.4 5h1.4v-2.4s-.1-2.4 2.4-2.4h4.1s2.3 0 2.3-2.2V5.3S16 2 11.9 2zm-2 1.8a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-2.6h-4v-.8h5.6S21 17.2 21 12c0-5.2-2.4-5-2.4-5h-1.4v2.4s.1 2.4-2.4 2.4h-4.1s-2.3 0-2.3 2.2v4.7S8 22 12.1 22zm2-1.8a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
        />
      </svg>
    );
  }

  // SQL Server
  if (url.includes("sql-server")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <ellipse cx="12" cy="5.5" rx="7.5" ry="3" fill="#EF4444" />
        <path
          fill="#CC2927"
          d="M4.5 5.5v4.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5c0 1.66-3.36 3-7.5 3s-7.5-1.34-7.5-3z"
        />
        <path
          fill="#B91C1C"
          d="M4.5 11.5V16c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-4.5c0 1.66-3.36 3-7.5 3s-7.5-1.34-7.5-3z"
        />
        <path
          fill="#991B1B"
          d="M4.5 17v1.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V17c0 1.66-3.36 3-7.5 3s-7.5-1.34-7.5-3z"
        />
      </svg>
    );
  }

  // Microsoft Excel
  if (url.includes("excel")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <rect x="6" y="3" width="15" height="18" rx="2" fill="#185C37" />
        <path fill="#21A366" d="M14 3h5a2 2 0 0 1 2 2v4h-7V3z" />
        <path fill="#33C481" d="M14 9h7v6h-7V9z" />
        <path fill="#107C41" d="M6 9h8v6H6V9z" />
        <rect x="2" y="6.5" width="11" height="11" rx="1.8" fill="#107C41" />
        <path
          fill="#FFFFFF"
          d="M5.1 9.1h1.65l.95 1.85.95-1.85h1.6l-1.7 2.9 1.8 2.9H8.65l-1-1.9-1 1.9H5l1.8-2.9-1.7-2.9z"
        />
      </svg>
    );
  }

  // Star Schema Data Modeling
  if (url.includes("star-schema")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <g stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round">
          <line x1="12" y1="8.5" x2="12" y2="5" />
          <line x1="12" y1="15.5" x2="12" y2="19" />
          <line x1="8.5" y1="12" x2="5" y2="12" />
          <line x1="15.5" y1="12" x2="19" y2="12" />
        </g>
        <rect x="8.5" y="8.5" width="7" height="7" rx="1.5" fill="#0284C7" />
        <circle cx="12" cy="4" r="2.2" fill="#38BDF8" />
        <circle cx="12" cy="20" r="2.2" fill="#38BDF8" />
        <circle cx="4" cy="12" r="2.2" fill="#38BDF8" />
        <circle cx="20" cy="12" r="2.2" fill="#38BDF8" />
      </svg>
    );
  }

  // Power BI
  if (url.includes("powerbi.microsoft.com")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <rect x="14.5" y="3" width="5.5" height="18" rx="1.5" fill="#C87E0E" />
        <rect x="9.25" y="7.5" width="5.5" height="13.5" rx="1.5" fill="#E6AD10" />
        <rect x="4" y="12" width="5.5" height="9" rx="1.5" fill="#F2C811" />
      </svg>
    );
  }

  // Power Query
  if (url.includes("power-query")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2.5" fill="#107C41" />
        <rect x="5" y="6.5" width="14" height="2.5" rx="0.8" fill="#A7F3D0" />
        <rect x="5" y="10.8" width="6" height="2.2" rx="0.6" fill="#34D399" />
        <rect x="5" y="14.6" width="6" height="2.2" rx="0.6" fill="#34D399" />
        <path
          fill="#FFFFFF"
          d="M15.8 10.6a3.4 3.4 0 1 0 3.1 4.8l-1.3-.5a2 2 0 1 1-.3-2.1l-1 .9h2.9v-2.9l-.9.8a3.4 3.4 0 0 0-2.5-1z"
        />
      </svg>
    );
  }

  // DAX
  if (url.includes("/dax")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <rect x="2.5" y="3.5" width="19" height="17" rx="3" fill="#CA8A04" />
        <text
          x="12"
          y="15.8"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11.5"
          fontWeight="700"
          fontStyle="italic"
          fontFamily="Georgia, serif"
        >
          fx
        </text>
      </svg>
    );
  }

  // Jira
  if (url.includes("jira")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path
          fill="#2684FF"
          d="M21.2 11.1L12.9 2.8 12 2 5.9 8.1l-3.1 3.1a1.2 1.2 0 0 0 0 1.7l5.8 5.8L12 22l6.1-6.1.1-.1 3-3a1.2 1.2 0 0 0 0-1.7zM12 15l-3-3 3-3 3 3-3 3z"
        />
        <path
          fill="#0052CC"
          d="M12 9a4.2 4.2 0 0 1 0-6L5.9 9.1 9 12.1 12 9z"
        />
        <path
          fill="#0052CC"
          d="M15 12l-3 3a4.2 4.2 0 0 1 0 6l6.1-6.1L15 12z"
        />
      </svg>
    );
  }

  // Figma
  if (url.includes("figma.com")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path fill="#F24E1E" d="M8.5 2H12v6.67H8.5a3.33 3.33 0 1 1 0-6.67z" />
        <path fill="#FF7262" d="M12 2h3.5a3.33 3.33 0 1 1 0 6.67H12V2z" />
        <path fill="#A259FF" d="M8.5 8.67H12v6.66H8.5a3.33 3.33 0 1 1 0-6.66z" />
        <circle cx="15.33" cy="12" r="3.33" fill="#1ABCFE" />
        <path fill="#0ACF83" d="M8.5 15.33H12v3.34a3.33 3.33 0 1 1-3.5-3.34z" />
      </svg>
    );
  }

  // draw.io
  if (url.includes("drawio.com")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F08705" />
        <path
          stroke="#FFFFFF"
          strokeWidth="1.7"
          fill="none"
          d="M12 9.5v2.2m0 0L8 14.5m4-2.8l4 2.8"
        />
        <rect x="9.3" y="5" width="5.4" height="4.4" rx="1" fill="#FFFFFF" />
        <rect x="5" y="14.5" width="5.2" height="4.2" rx="1" fill="#FFFFFF" />
        <rect x="13.8" y="14.5" width="5.2" height="4.2" rx="1" fill="#FFFFFF" />
      </svg>
    );
  }

  // Statistical & Survey Analysis
  if (url.includes("github.com")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <rect x="3.5" y="13.5" width="3.8" height="7" rx="1" fill="#10B981" />
        <rect x="10.1" y="9.5" width="3.8" height="11" rx="1" fill="#34D399" />
        <rect x="16.7" y="5.5" width="3.8" height="15" rx="1" fill="#059669" />
        <path
          fill="none"
          stroke="#A7F3D0"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 9.5l5.5-3 4.5 2 5.5-4.5"
        />
      </svg>
    );
  }

  // English Proficiency / Languages
  if (url.includes("/about")) {
    return (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="1.9"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="4.2"
          ry="9"
          fill="none"
          stroke="#60A5FA"
          strokeWidth="1.6"
        />
        <line x1="3.4" y1="9.2" x2="20.6" y2="9.2" stroke="#60A5FA" strokeWidth="1.5" />
        <line x1="3.4" y1="14.8" x2="20.6" y2="14.8" stroke="#60A5FA" strokeWidth="1.5" />
      </svg>
    );
  }

  // Default fallback
  return (
    <span
      aria-hidden="true"
      className="inline-block w-2 h-2 rounded-sm bg-secondary-color dark:bg-primary-color mr-2 flex-shrink-0"
    />
  );
}
