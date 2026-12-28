"use client";
import { usePathname } from "next/navigation";

export default function UnmountStudio({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio") || pathname?.startsWith("/resume")) {
    return null;
  }
  return <>{children}</>;
}
