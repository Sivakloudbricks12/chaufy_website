"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface NavLink {
  label: string;
  href: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const NAV_LINKS: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact Us", href: "/contact" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface NavLinkItemProps {
  link: NavLink;
  active: boolean;
  onClick: () => void;
  tabIndex?: number;
}

function NavLinkItem({ link, active, onClick, tabIndex }: NavLinkItemProps) {
  return (
    <li>
      <Link
        href={link.href}
        tabIndex={tabIndex}
        onClick={onClick}
        className={cn(
          "relative text-[15px] font-medium tracking-wide transition-colors duration-200",
          "after:absolute after:left-0 after:-bottom-0.5 after:h-0.5fter:w-full",
          "after:origin-left after:scale-x-0 after:transition-transform after:duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aaee00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#8c8c8c] rounded-sm",
          active
            ? "text-[#aaee00] after:bg-[#aaee00] after:scale-x-100"
            : "text-[#1a1a1a] hover:text-[#aaee00] after:bg-[#aaee00] hover:after:scale-x-100"
        )}
        aria-current={active ? "page" : undefined}
      >
        {link.label}
      </Link>
    </li>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close on outside click
  useEffect(() => {
    if (!mobileOpen) return;

    function handleOutsideClick(e: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(e.target as Node)
      ) {
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [mobileOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        hamburgerRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href;

  return (
    <header className="w-full sticky top-0 z-50 shadow-md">
      <nav
        className="w-full h-16 bg-[#8c8c8c] flex items-center justify-between px-10 sm:px-14 lg:px-20"
        aria-label="Main navigation"
      >
        {/* ── Logo ── */}
     <Link
  href="/"
  className="text-[#CCFF66] font-medium text-[28px] sm:text-[36px] lg:text-[45px] leading-none select-none"
  style={{ fontFamily: "Pondar, sans-serif", letterSpacing: "0" }}
  aria-label="Chaufy — Home"
>
  CHAUFY
</Link>

        {/* ── Desktop Nav ── */}
        <ul
          className="hidden md:flex items-center gap-8 lg:gap-10 list-none"
          role="list"
        >
          {NAV_LINKS.map((link) => (
            <NavLinkItem
              key={link.href}
              link={link}
              active={isActive(link.href)}
              onClick={() => {}}
            />
          ))}
        </ul>

        {/* ── Hamburger (Mobile) ── */}
        <button
          ref={hamburgerRef}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className={cn(
            "md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.25 rounded-sm",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aaee00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#8c8c8c]"
          )}
        >
          <span
            className={cn(
              "block h-0.5 w-6 bg-[#1a1a1a] rounded-full transition-all duration-300 origin-center",
              mobileOpen && "rotate-45 translate-y-1.75"
            )}
          />
          <span
            className={cn(
              "block h-0.5 w-6 bg-[#1a1a1a] rounded-full transition-all duration-300",
              mobileOpen && "opacity-0 scale-x-0"
            )}
          />
          <span
            className={cn(
              "block h-0.5 w-6 bg-[#1a1a1a] rounded-full transition-all duration-300 origin-center",
              mobileOpen && "-rotate-45 -translate-y-1.75"
            )}
          />
        </button>
      </nav>

      {/* ── Mobile Dropdown Menu ── */}
      <div
        id="mobile-menu"
        ref={menuRef}
        aria-hidden={!mobileOpen}
        className={cn(
          "md:hidden bg-[#7e7e7e] overflow-hidden transition-all duration-300 ease-in-out",
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <ul
          className="flex flex-col list-none px-10 sm:px-14 py-3 gap-1"
          role="list"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "block w-full py-3 px-2 text-[15px] font-medium tracking-wide border-b border-[#9a9a9a] last:border-0",
                  "transition-colors duration-200 rounded-sm",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#aaee00] focus-visible:ring-offset-1 focus-visible:ring-offset-[#7e7e7e]",
                  isActive(link.href)
                    ? "text-[#aaee00]"
                    : "text-[#1a1a1a] hover:text-[#aaee00]"
                )}
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}