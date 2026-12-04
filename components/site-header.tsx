"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/achievements", label: "Achievements" },
  { href: "/cv", label: "CV" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDetailsElement>(null);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
    setMenuOpen(false);
  };

  useEffect(() => {
    let animationFrame = 0;
    const updateScrollState = () => {
      animationFrame = 0;
      setIsScrolled(window.scrollY > 20);
    };
    const scheduleScrollState = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateScrollState);
    };

    scheduleScrollState();
    window.addEventListener("scroll", scheduleScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleScrollState);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    const closeOnDesktopResize = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };
    const desktopBreakpoint = window.matchMedia("(min-width: 801px)");

    desktopBreakpoint.addEventListener("change", closeOnDesktopResize);
    return () => {
      desktopBreakpoint.removeEventListener("change", closeOnDesktopResize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        closeMenu();
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeMenu();
      headerRef.current
        ?.querySelector<HTMLElement>(".menu-toggle")
        ?.focus();
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const renderLinks = () =>
    links.map((link) => (
      <Link
        aria-current={pathname === link.href ? "page" : undefined}
        className={pathname === link.href ? "nav-link active" : "nav-link"}
        href={link.href}
        key={link.href}
        onClick={closeMenu}
      >
        {link.label}
      </Link>
    ));

  return (
    <header
      className={`site-header${isScrolled ? " is-scrolled" : ""}`}
      ref={headerRef}
    >
      <div className="header-inner">
        <Link
          aria-label="Abdullah Ahmer, home"
          className="brand"
          href="/"
          onClick={closeMenu}
        >
          <span aria-hidden="true" className="brand-mark">
            <Image
              alt=""
              height={35}
              src="/bulu.gif"
              unoptimized
              width={35}
            />
          </span>
          <span className="brand-name">Abdullah Ahmer</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="desktop-navigation"
        >
          {renderLinks()}
        </nav>
        <details
          className="mobile-navigation"
          onToggle={(event) => setMenuOpen(event.currentTarget.open)}
          ref={menuRef}
        >
          <summary
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          >
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile navigation" id="primary-navigation">
            {renderLinks()}
          </nav>
        </details>
        <div className="header-actions">
          <Link className="header-cta" href="/contact">
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
