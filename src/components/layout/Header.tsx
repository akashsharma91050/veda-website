"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Globe, Heart, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { FaGithub } from "react-icons/fa";
import { VedaMark } from "@/components/art/VedaMark";
import { primaryNav, secondaryNav, siteConfig } from "@/config/site";

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerState, setDrawerState] = useState({ pathname, open: false });
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  /* The drawer is bound to the route it was opened on, so navigating
     (including browser back/forward) closes it without an extra effect. */
  const mobileOpen = drawerState.open && drawerState.pathname === pathname;
  const setMobileOpen = useCallback(
    (open: boolean) => setDrawerState({ pathname, open }),
    [pathname],
  );

  /* Sticky header shrink state */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback((restoreFocus = true) => {
    setDrawerState((previous) => ({ ...previous, open: false }));
    if (restoreFocus) {
      window.requestAnimationFrame(() => toggleRef.current?.focus());
    }
  }, []);

  /* Lock page scroll + handle Escape while the drawer is open */
  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen, closeMenu]);

  const onDrawerKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Tab") return;
    const root = drawerRef.current;
    if (!root) return;
    const focusable = Array.from(
      root.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.offsetParent !== null);
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="header-top">
        <div className="container header-top-inner">
          <VedaMark href="/" className="site-brand" />

          <nav className="header-nav" aria-label="Primary">
            {primaryNav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="header-nav-link"
                  data-active={active}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            {siteConfig.links.github && (
              <a
                href={siteConfig.links.github}
                className="header-action header-action--icon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Veda on GitHub"
                title="Veda on GitHub"
              >
                <FaGithub size={17} aria-hidden="true" />
              </a>
            )}
            <Link
              href="/donate"
              className="header-action"
              data-active={isActivePath(pathname, "/donate")}
            >
              <Heart size={16} aria-hidden="true" className="header-action-icon" />
              <span>Donate</span>
            </Link>
            <Link href="/web-app" className="btn btn-primary btn-sm header-cta">
              <Globe size={15} aria-hidden="true" />
              Open Web App
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => closeMenu()}
            />
            <motion.aside
              id="mobile-menu"
              ref={drawerRef}
              className="menu-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              onKeyDown={onDrawerKeyDown}
              initial={{ x: "104%" }}
              animate={{ x: 0 }}
              exit={{ x: "104%" }}
              transition={{ type: "spring", stiffness: 360, damping: 38, mass: 0.85 }}
            >
              <div className="menu-drawer-head">
                <VedaMark iconOnly label="Veda" />
                <span className="menu-drawer-title">Menu</span>
                <button
                  ref={closeRef}
                  type="button"
                  className="menu-close"
                  onClick={() => closeMenu()}
                  aria-label="Close menu"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <nav className="menu-nav" aria-label="Mobile primary">
                {primaryNav.map((item, index) => {
                  const active = isActivePath(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="menu-nav-link"
                      data-active={active}
                      aria-current={active ? "page" : undefined}
                      onClick={() => closeMenu(false)}
                    >
                      <span className="menu-nav-index" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="menu-more">
                <span className="menu-more-title">More from Veda</span>
                <div className="menu-more-grid">
                  {secondaryNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="menu-more-link"
                      onClick={() => closeMenu(false)}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="menu-actions">
                <Link
                  href="/web-app"
                  className="btn btn-primary menu-action-primary"
                  onClick={() => closeMenu(false)}
                >
                  <Globe size={17} aria-hidden="true" />
                  Open Web App
                </Link>
                <div className="menu-action-row">
                  <Link
                    href="/donate"
                    className="menu-action"
                    onClick={() => closeMenu(false)}
                  >
                    <Heart size={16} aria-hidden="true" />
                    Donate
                  </Link>
                  {siteConfig.links.github && (
                    <a
                      href={siteConfig.links.github}
                      className="menu-action"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => closeMenu(false)}
                    >
                      <FaGithub size={16} aria-hidden="true" />
                      GitHub
                      <ArrowUpRight size={14} aria-hidden="true" className="header-action-arrow" />
                    </a>
                  )}
                </div>
              </div>

              <div className="menu-drawer-foot">
                <span className="status-dot" aria-hidden="true" />
                No ads. No trackers. Just stories.
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
