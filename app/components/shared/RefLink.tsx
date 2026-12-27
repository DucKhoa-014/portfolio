import { Url } from "next/dist/shared/lib/router/router";
import { HTMLAttributeAnchorTarget } from "react";

export default function RefLink({
  href,
  children,
  className,
  target,
}: {
  href: Url;
  children?: React.ReactNode;
  className?: string;
  target?: HTMLAttributeAnchorTarget;
}) {
  const urlStr = typeof href === "string" ? href : String(href);
  const isExternal =
    urlStr.startsWith("http://") || urlStr.startsWith("https://");
  const resolvedTarget = target ?? (isExternal ? "_blank" : undefined);

  return (
    <a
      href={urlStr}
      rel={isExternal ? "noopener noreferrer" : undefined}
      target={resolvedTarget}
      className={className}
    >
      {children}
    </a>
  );
}
