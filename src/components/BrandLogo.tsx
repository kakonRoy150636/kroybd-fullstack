"use client";

import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "w-8 h-8",
  md: "w-10 h-10",
  lg: "w-12 h-12",
};

export function BrandLogo({ className, size = "md", href }: BrandLogoProps) {
  const logo = (
    <img
      src="/brand/kroybd-icon.png"
      alt="KROYBD logo"
      className={`${SIZE_CLASSES[size]} object-contain drop-shadow-lg`}
      width={192}
      height={192}
      loading="eager"
      decoding="async"
    />
  );

  if (!href) return <span className={`inline-block ${className ?? ""}`}>{logo}</span>;

  return (
    <Link href={href} className={`inline-block ${className ?? ""}`}>
      {logo}
    </Link>
  );
}
