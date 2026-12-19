"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { BrandLockup } from "./brand";
import { Icon } from "./icons";
import { buttonClass } from "./ui";

export type NavService = { slug: string; shortTitle: string; cardSummary: string };

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services", dropdown: true },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader({ services, telHref, phoneLabel }: { services: NavService[]; telHref: string; phoneLabel: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const ddId = useId();

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

  // Close menus on navigation (render-phase reset keyed by pathname).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        dropdownRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    document.addEventListener("keydown", onKey);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setMobileOpen(false);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow duration-300 supports-[backdrop-filter]:bg-white/85 ${
          scrolled || mobileOpen ? "border-line shadow-[0_6px_24px_-18px_rgb(15_35_72/0.45)]" : "border-transparent"
        }`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <BrandLockup priority />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((l) =>
                "dropdown" in l ? (
                  <li key={l.href}>
                    <div
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <button
                        type="button"
                        aria-expanded={servicesOpen}
                        aria-controls={ddId}
                        // Mouse clicks follow a hover-open, so keep it open; keyboard/touch toggles.
                        onClick={(e) => setServicesOpen((v) => (e.detail > 0 && e.nativeEvent instanceof PointerEvent && e.nativeEvent.pointerType === "mouse" ? true : !v))}
                        className={`inline-flex h-11 items-center gap-1 rounded-full px-4 text-[0.92rem] font-semibold transition-colors ${
                          isActive(l.href) ? "text-navy-900" : "text-ink-muted hover:text-navy-900"
                        }`}
                      >
                        {l.label}
                        <Icon name="chevron" className={`size-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                      </button>
                      <div
                        id={ddId}
                        hidden={!servicesOpen}
                        className="absolute top-full left-1/2 w-[38rem] -translate-x-1/2 pt-3"
                      >
                        <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
                          <ul className="grid grid-cols-2 gap-1 p-3">
                            {services.map((s) => (
                              <li key={s.slug}>
                                <Link
                                  href={`/services/${s.slug}`}
                                  className="block rounded-xl p-3 transition-colors hover:bg-navy-50 focus-visible:bg-navy-50"
                                >
                                  <span className="block text-sm font-bold text-navy-900">{s.shortTitle}</span>
                                  <span className="mt-1 line-clamp-2 block text-[0.8rem] leading-snug text-ink-muted">
                                    {s.cardSummary}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <div className="flex items-center justify-between border-t border-line bg-navy-50 px-6 py-3.5 text-sm">
                            <span className="text-ink-muted">Not sure which applies to your school?</span>
                            <Link href="/services" className="font-semibold text-navy-700 hover:text-navy-900">
                              View all services →
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className={`relative inline-flex h-11 items-center rounded-full px-4 text-[0.92rem] font-semibold transition-colors ${
                        isActive(l.href) ? "text-navy-900" : "text-ink-muted hover:text-navy-900"
                      }`}
                    >
                      {l.label}
                      {isActive(l.href) && (
                        <span aria-hidden className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-saffron-500" />
                      )}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telHref}
              className="hidden items-center gap-2 rounded-full px-3 text-sm font-semibold text-navy-800 hover:text-navy-900 xl:inline-flex"
              aria-label={`Call ${phoneLabel}`}
            >
              <Icon name="phone" className="size-4 text-saffron-600" />
              {phoneLabel}
            </a>
            <span className="hidden sm:block">
              <Link href="/contact" className={buttonClass("primary", "md")}>
                Request a Consultation
              </Link>
            </span>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full text-navy-900 hover:bg-navy-50 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls={menuId}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <Icon name={mobileOpen ? "close" : "menu"} className="size-6" />
            </button>
          </div>
        </div>

      </header>

        {/* Mobile menu */}
        <div
          id={menuId}
          hidden={!mobileOpen}
          className="fixed inset-x-0 top-[4.5rem] bottom-0 z-[45] overflow-y-auto overscroll-contain border-t border-line bg-white lg:hidden"
        >
          <nav aria-label="Mobile" className="container-page py-6">
            <ul className="divide-y divide-line">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`flex items-center justify-between py-4 text-lg font-semibold ${
                      isActive(l.href) ? "text-navy-900" : "text-ink"
                    }`}
                  >
                    {l.label}
                    <Icon name="arrow" className="size-5 text-saffron-600" />
                  </Link>
                  {"dropdown" in l && (
                    <ul className="mb-4 grid gap-1 border-l-2 border-saffron-200 pl-4">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}`}
                            aria-current={pathname === `/services/${s.slug}` ? "page" : undefined}
                            className="block py-2 text-[0.95rem] text-ink-muted hover:text-navy-900"
                          >
                            {s.shortTitle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <Link href="/contact" className={buttonClass("primary", "lg", "w-full")}>
                Request a Consultation
              </Link>
              <a href={telHref} className={buttonClass("secondary", "lg", "w-full")}>
                <Icon name="phone" className="size-[1.1rem]" /> Call {phoneLabel}
              </a>
            </div>
          </nav>
        </div>
    </>
  );
}
