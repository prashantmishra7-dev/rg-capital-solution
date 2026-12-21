"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { homeSectionNav } from "@/data/navigation";
import { SiteSearch } from "./SiteSearch";
import type { NavItem, NavLink } from "@/types/content";

interface SiteNavProps {
  items: NavItem[];
  loanLinks: NavLink[];
  cta: NavLink;
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Fraction of the viewport height at which a section counts as "in view". */
const SPY_LINE = 0.35;

/**
 * Homepage scroll spy. Returns the href of the header item whose section is in
 * view, `null` when the section in view has no header item, or `undefined`
 * when not on the homepage (callers then fall back to the current page).
 */
function useHomeScrollSpy(pathname: string) {
  const [spy, setSpy] = useState<{ path: string; href: string | null }>({ path: "", href: "/" });

  useEffect(() => {
    if (pathname !== "/") return;
    const targets = homeSectionNav
      .map((s) => ({ el: document.querySelector<HTMLElement>(s.selector), href: s.href }))
      .filter((t): t is { el: HTMLElement; href: string | null } => t.el !== null)
      .sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    if (!targets.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * SPY_LINE;
      let current: string | null = "/";
      for (const t of targets) {
        if (t.el.getBoundingClientRect().top <= line) current = t.href;
        else break;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const last = targets.at(-1);
      if (atBottom && last) current = last.href;
      setSpy((prev) => (prev.path === pathname && prev.href === current ? prev : { path: pathname, href: current }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (pathname !== "/") return undefined;
  return spy.path === "/" ? spy.href : "/";
}

/** Header navigation: desktop menu with an accessible Loans disclosure, and a mobile menu panel. */
export function SiteNav({ items, loanLinks, cta }: SiteNavProps) {
  const pathname = usePathname();
  const spyHref = useHomeScrollSpy(pathname);
  /** Visual highlight: the section in view on the homepage, otherwise the current page. */
  const highlighted = (href: string) => (spyHref === undefined ? isActive(pathname, href) : spyHref === href);
  const [loansOpen, setLoansOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const loansRef = useRef<HTMLLIElement>(null);
  const loansButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const loansMenuId = useId();
  const mobileMenuId = useId();

  // Close menus when the route changes. Tracking the previous path in state
  // avoids an effect-driven cascade.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setLoansOpen(false);
    setMobileOpen(false);
  }

  const closeLoans = useCallback((returnFocus: boolean) => {
    setLoansOpen(false);
    if (returnFocus) loansButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!loansOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (loansRef.current && !loansRef.current.contains(e.target as Node)) closeLoans(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLoans(true);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [loansOpen, closeLoans]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        mobileButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const onLoansBlur = (e: React.FocusEvent<HTMLLIElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setLoansOpen(false);
  };

  return (
    <>
      <nav aria-label="Main" className="site-nav">
        <ul className="site-nav__list">
          {items.map((item) =>
            item.href === "/loans" ? (
              <li key={item.href} className="site-nav__item site-nav__item--has-menu" ref={loansRef} onBlur={onLoansBlur}>
                <button
                  ref={loansButtonRef}
                  type="button"
                  className="site-nav__link site-nav__trigger"
                  aria-expanded={loansOpen}
                  aria-controls={loansMenuId}
                  data-active={highlighted("/loans") || undefined}
                  onClick={() => setLoansOpen((v) => !v)}
                >
                  {item.label}
                  <ChevronDown size={16} aria-hidden="true" className="site-nav__chevron" />
                </button>
                <div id={loansMenuId} className="mega-menu" hidden={!loansOpen}>
                  <ul className="mega-menu__list">
                    {loanLinks.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="mega-menu__link" aria-current={pathname === l.href ? "page" : undefined}>
                          <span className="mega-menu__title">{l.label}</span>
                          {l.description ? <span className="mega-menu__desc">{l.description}</span> : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/loans" className="mega-menu__all" aria-current={pathname === "/loans" ? "page" : undefined}>
                    View all loan categories
                  </Link>
                </div>
              </li>
            ) : (
              <li key={item.href} className="site-nav__item">
                <Link
                  href={item.href}
                  className="site-nav__link"
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  data-active={highlighted(item.href) || undefined}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>

      <SiteSearch />

      <Link href={cta.href} className="btn btn--primary btn--md header__cta">
        <span>{cta.label}</span>
      </Link>

      <button
        ref={mobileButtonRef}
        type="button"
        className="menu-toggle"
        aria-expanded={mobileOpen}
        aria-controls={mobileMenuId}
        onClick={() => setMobileOpen((v) => !v)}
      >
        {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        <span>{mobileOpen ? "Close" : "Menu"}</span>
        <span className="visually-hidden"> main menu</span>
      </button>

      <div id={mobileMenuId} className="mobile-menu" hidden={!mobileOpen}>
        <nav aria-label="Main (mobile)">
          <ul className="mobile-menu__list">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="mobile-menu__link" aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label === "Loans" ? "All loan categories" : item.label}
                </Link>
                {item.href === "/loans" ? (
                  <ul className="mobile-menu__sub">
                    {loanLinks.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="mobile-menu__sublink" aria-current={pathname === l.href ? "page" : undefined}>
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <Link href={cta.href} className="btn btn--primary btn--lg mobile-menu__cta">
            <span>{cta.label}</span>
          </Link>
        </nav>
      </div>
    </>
  );
}
