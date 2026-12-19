import Link from "next/link";
import { Icon } from "@/components/icons";
import { RayMotif } from "@/components/sections";
import { ButtonLink } from "@/components/ui";
import { services } from "@/content/services";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-50">
      <RayMotif className="pointer-events-none absolute -top-8 left-1/2 w-[40rem] -translate-x-1/2 opacity-50" />
      <div className="container-page relative py-20 text-center sm:py-28">
        <p className="font-serif text-7xl font-semibold text-navy-700/20 sm:text-8xl">404</p>
        <h1 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">We couldn&apos;t find that page</h1>
        <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-ink-muted">
          The page may have moved or the link may be incorrect. Try one of the pages below, or get in touch.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="lg">
            Go to the home page
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary" size="lg">
            Contact us
          </ButtonLink>
        </div>
        <ul className="mx-auto mt-14 grid max-w-3xl gap-2 text-left sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="flex items-center justify-between rounded-xl border border-line bg-white px-5 py-3.5 font-semibold text-navy-900 hover:border-navy-700/40"
              >
                {s.title}
                <Icon name="arrow" className="size-4 text-navy-700" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
