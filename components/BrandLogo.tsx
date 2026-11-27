import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  href?: string;
  ariaLabel?: string;
}

export function BrandLogo({
  href = "/",
  ariaLabel = "ULIN, kembali ke beranda",
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className="inline-flex min-h-11 items-center transition-opacity duration-150 hover:opacity-80"
    >
      <Image
        src="/img/ulin-wordmark.svg"
        alt="ulin."
        width={94}
        height={36}
        preload
        className="h-6 w-auto md:h-7"
      />
    </Link>
  );
}
