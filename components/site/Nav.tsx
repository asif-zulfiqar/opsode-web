"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { site, type NavLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Led } from "@/components/ui/Led";
import { Logo } from "./Logo";

const { nav } = site;

function normalize(path: string) {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

function NavAnchor({
  link,
  className,
  current,
  onClick,
  children,
}: {
  link: NavLink;
  className?: string;
  current?: boolean;
  onClick?: () => void;
  children?: ReactNode;
}) {
  const content = children ?? link.label;
  if (link.external) {
    return (
      <a href={link.href} className={className} onClick={onClick}>
        {content}
      </a>
    );
  }
  return (
    <Link
      href={link.href}
      className={className}
      aria-current={current ? "page" : undefined}
      onClick={onClick}
    >
      {content}
    </Link>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M2 6h14M2 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

const roundButton =
  "grid size-11 place-items-center rounded-full bg-roast text-cream shadow-[inset_0_0_0_1px_var(--color-bark),inset_0_1px_0_rgb(255_255_255/0.06)] transition-colors hover:bg-bark";

export function Nav() {
  const pathname = normalize(usePathname() ?? "/");
  const isCurrent = (href: string) => normalize(href) === pathname;

  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const sheetId = useId();

  const openMenu = useCallback(() => {
    dialogRef.current?.showModal();
    setOpen(true);
  }, []);
  const closeMenu = useCallback(() => dialogRef.current?.close(), []);

  // The sheet is mobile only: close it if the viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && dialogRef.current?.close();
    mq.addEventListener("change", onChange);
    const dialog = dialogRef.current;
    return () => {
      mq.removeEventListener("change", onChange);
      dialog?.close();
    };
  }, []);

  return (
    <header className="absolute inset-x-0 top-3 z-40 lg:top-[22px]">
      {/* Desktop pill */}
      <nav
        aria-label="Main"
        className="mx-auto hidden h-[68px] w-[min(1100px,calc(100%-40px))] items-center rounded-full bg-espresso pr-2.5 pl-4 leading-[normal] shadow-pill lg:flex"
      >
        <Link href="/" aria-label={nav.homeLabel} className="flex rounded-full">
          <Logo className="h-[50px]" />
        </Link>
        <ul className="ml-14 flex gap-[30px] text-[15px] text-oat">
          {nav.links.map((link) => (
            <li key={link.label}>
              <NavAnchor
                link={link}
                current={isCurrent(link.href)}
                className="rounded-sm transition-colors hover:text-cream aria-[current=page]:text-cream"
              />
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <NavAnchor
            link={nav.signIn}
            className="mr-3.5 rounded-sm text-[15px] text-oat transition-colors hover:text-cream"
          />
          <Button href={nav.cta.href} size="nav">
            {nav.cta.label}
          </Button>
        </div>
      </nav>

      {/* Mobile pill */}
      <div className="mx-auto flex h-[60px] w-[calc(100%-24px)] items-center justify-between rounded-full bg-espresso pr-2 pl-3 shadow-pill lg:hidden">
        <Link href="/" aria-label={nav.homeLabel} className="flex rounded-full">
          <Logo className="h-11" />
        </Link>
        <button
          type="button"
          className={roundButton}
          aria-label={nav.menuOpenLabel}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={sheetId}
          onClick={openMenu}
        >
          <MenuIcon />
        </button>
      </div>

      {/* Mobile sheet */}
      <dialog
        ref={dialogRef}
        id={sheetId}
        aria-label={nav.menuTitle}
        data-lenis-prevent
        onClose={() => setOpen(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-espresso p-0 text-cream open:flex open:animate-[sheet-in_240ms_var(--ease-out-soft)] open:flex-col backdrop:bg-espresso/60 lg:hidden"
      >
        <div className="mx-auto mt-3 flex h-[60px] w-[calc(100%-24px)] flex-none items-center justify-between pr-2 pl-3">
          <Link href="/" aria-label={nav.homeLabel} className="flex rounded-full" onClick={closeMenu}>
            <Logo className="h-11" />
          </Link>
          <button
            type="button"
            className={roundButton}
            aria-label={nav.menuCloseLabel}
            onClick={closeMenu}
            autoFocus
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Main" className="mt-8 flex-1 overflow-y-auto px-6">
          <ul className="border-b border-bark">
            {nav.links.map((link) => {
              const current = isCurrent(link.href);
              return (
                <li key={link.label} className="border-t border-bark">
                  <NavAnchor
                    link={link}
                    current={current}
                    onClick={closeMenu}
                    className={cn(
                      "flex items-center justify-between py-4 font-display text-[34px] leading-none font-bold tracking-[-0.045em] transition-colors",
                      current ? "text-cream" : "text-oat hover:text-cream",
                    )}
                  >
                    {link.label}
                    <Led tone={current ? "signal" : "off"} />
                  </NavAnchor>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-none flex-col gap-3 px-6 pt-6 pb-[max(24px,env(safe-area-inset-bottom))]">
          <Button href={nav.cta.href} onClick={closeMenu} className="w-full">
            {nav.cta.label}
          </Button>
          <a href={nav.signIn.href} onClick={closeMenu} className="btn btn-ghost-dark w-full">
            {nav.signIn.label}
          </a>
        </div>
      </dialog>
    </header>
  );
}
