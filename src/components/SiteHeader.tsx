"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { navLinks, site } from "@/data/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    document.documentElement.classList.add("menu-open");

    const getFocusable = () => {
      const menuNodes = menuRef.current
        ? Array.from(
            menuRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
          )
        : [];
      return [toggleRef.current, ...menuNodes].filter(Boolean) as HTMLElement[];
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const nodes = getFocusable();
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1061px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const closeMenu = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <header
        className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}
      >
        <div className="wrap site-header__inner">
          <a
            className="brand"
            href="#inicio"
            aria-label="Dom F Barber Club — voltar ao início"
            onClick={() => closeMenu()}
          >
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={44}
              height={44}
              className="brand__mark"
              preload
            />
            <span className="brand__text">
              <span className="brand__name" translate="no">
                Dom F
              </span>
              <span className="brand__sub" translate="no">
                Barber Club
              </span>
            </span>
          </a>

          <nav className="site-header__nav" aria-label="Navegação principal">
            {navLinks.map((link) => (
              <a key={link.href} className="nav-link" href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <a
              className="btn btn--primary btn--sm site-header__cta"
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <CalendarDays size={16} aria-hidden="true" />
              Agendar horário
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <button
              ref={toggleRef}
              type="button"
              className="site-header__toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="wrap mobile-menu__inner">
          <nav className="mobile-menu__nav" aria-label="Navegação móvel">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                className="mobile-menu__link"
                href={link.href}
                onClick={() => closeMenu(true)}
              >
                <span className="mobile-menu__num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{link.label}</span>
                <ArrowUpRight size={22} aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="mobile-menu__footer">
            <div className="mobile-menu__actions">
              <a
                className="btn btn--primary btn--lg"
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => closeMenu()}
              >
                <CalendarDays size={18} aria-hidden="true" />
                Agendar horário
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a
                className="btn btn--ghost btn--lg"
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => closeMenu()}
              >
                <MessageCircle size={18} aria-hidden="true" />
                Falar no WhatsApp
              </a>
            </div>

            <div className="mobile-menu__meta">
              <p>
                <MapPin size={15} aria-hidden="true" />
                Rua Cônego Braveza, 526 · Fortaleza, CE
              </p>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon size={15} />
                {site.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
