"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/#chapters", label: "الفصول", activeOn: "/chapter" },
  { href: "/#how", label: "طريقة الشرح" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || "";
  const isActive = (link: { activeOn?: string }) =>
    Boolean(link.activeOn && pathname.startsWith(link.activeOn));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="container-page flex h-[70px] items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-display text-[27px] leading-none text-green">سطر</span>
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-gold" />
        </Link>

        <nav className="hidden items-center gap-8 text-[15px] text-ink-soft md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link) ? "page" : undefined}
              className={`relative transition-colors hover:text-green ${
                isActive(link) ? "text-green" : ""
              }`}
            >
              {link.label}
              {isActive(link) ? (
                <span className="absolute -bottom-[6px] right-0 h-[2px] w-full rounded-full bg-gold" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link href="/chapter/1/lesson/1-1" className="btn btn-primary hidden px-5 py-2.5 text-[14px] md:inline-flex">
            ابدأ الدرس ١‎-‎١
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "اقفل القائمة" : "افتح القائمة"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card md:hidden"
        >
          <span className="relative block h-3 w-4">
            <span
              className={`absolute inset-x-0 top-0 h-[1.5px] bg-green transition-transform duration-300 ${
                open ? "translate-y-[5.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute inset-x-0 top-[5.5px] h-[1.5px] bg-green transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute inset-x-0 top-[11px] h-[1.5px] bg-green transition-transform duration-300 ${
                open ? "-translate-y-[5.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`overflow-hidden border-line bg-paper transition-[max-height] duration-300 md:hidden ${
          open ? "max-h-[340px] border-t" : "max-h-0"
        }`}
      >
        <nav className="container-page grid gap-1 py-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(link) ? "page" : undefined}
              className={`flex items-center justify-between rounded-xl px-2 py-2.5 text-[15.5px] transition-colors hover:bg-paper-2/60 hover:text-green ${
                isActive(link) ? "text-green" : "text-ink-soft"
              }`}
            >
              {link.label}
              {isActive(link) ? <span className="h-1.5 w-1.5 rounded-full bg-gold" /> : null}
            </Link>
          ))}
          <Link
            href="/chapter/1/lesson/1-1"
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-2 px-5 py-3 text-[15px]"
          >
            ابدأ الدرس ١‎-‎١
          </Link>
        </nav>
      </div>
    </header>
  );
}
