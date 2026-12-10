"use client";

import { scrollToTarget, useLenis } from "./SmoothScroll";

export default function ScrollLink({
  href,
  className,
  children,
  onNavigate,
  ...rest
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  onNavigate?: () => void;
  "aria-label"?: string;
}) {
  const lenis = useLenis();
  return (
    <a
      {...rest}
      href={href}
      className={className}
      onClick={(e) => {
        if (!href.startsWith("#")) return;
        e.preventDefault();
        onNavigate?.();
        scrollToTarget(lenis, href === "#top" ? 0 : href);
      }}
    >
      {children}
    </a>
  );
}
