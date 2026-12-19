import Image from "next/image";
import Link from "next/link";
import mark from "@/public/brand/swastik-consultancy-mark.png";
import fullLogo from "@/public/brand/swastik-consultancy-logo.png";

/**
 * Header lockup: the logo's symbol (cropped from the supplied logo, unaltered)
 * with the business name set in type. TODO(client): approve this lockup, or
 * supply a horizontal logo file to replace it.
 */
export function BrandLockup({ priority = false }: { priority?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-lg"
    >
      <Image
        src={mark}
        alt=""
        priority={priority}
        sizes="56px"
        className="h-10 w-auto sm:h-11"
      />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.2rem] font-semibold tracking-tight text-navy-900 sm:text-[1.35rem]">
          Swastik
        </span>{" "}
        <span className="mt-1 text-[0.62rem] font-bold tracking-[0.28em] text-navy-700 sm:text-[0.68rem]">
          CONSULTANCY
        </span>
        <span className="sr-only">, home</span>
      </span>
    </Link>
  );
}

/** Full supplied logo, always placed on a light surface to keep its colours true. */
export function FullLogo({ className = "w-40", sizes = "200px" }: { className?: string; sizes?: string }) {
  return <Image src={fullLogo} alt="Swastik Consultancy logo" sizes={sizes} className={`h-auto ${className}`} />;
}
