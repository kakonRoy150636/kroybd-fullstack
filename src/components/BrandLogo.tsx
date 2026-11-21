"use client";

import Link from "next/link";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "w-36",
  md: "w-40",
  lg: "w-52",
};

export function BrandLogo({ className, size = "md", href }: BrandLogoProps) {
  const logo = (
    <Image
      src="/brand/kroy-studio-logo.png"
      alt="KROY — 24H Web Studio"
      className={`${SIZE_CLASSES[size]} h-auto object-contain`}
      width={813}
      height={242}
      priority
    />
  );

  if (!href) return <span className={`inline-flex ${className ?? ""}`}>{logo}</span>;

  return (
    <Link href={href} className={`inline-flex ${className ?? ""}`}>
      {logo}
    </Link>
  );
}
