"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/navigation/theme-toggle";
import { MobileMenu } from "./mobile-menu";
import { navLinks } from "./nav-links";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string, isRoute: boolean) => {
    if (!isRoute) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:top-4">
      <div
        className={cn(
          "glass mx-auto flex w-fit max-w-[calc(100vw-2rem)] items-center gap-3 rounded-full py-2 pr-2 pl-5 transition-[box-shadow,padding] duration-300 sm:gap-6",
          scrolled && "glass-dense",
        )}
      >
        <Link
          href="/"
          className="font-display text-[0.9375rem] font-semibold tracking-tight text-fg transition-colors hover:text-brand-text sm:text-base"
        >
          {profile.name.split(" ")[0]}
          <span className="text-brand-text">.</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full p-1">
            {navLinks.map((link) => {
              const active = isActive(link.href, link.isRoute);
              return (
                <li key={link.href} className="relative">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative z-10 block rounded-full px-4 py-1.5 text-[0.875rem] transition-colors",
                      active ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {link.label}
                  </Link>
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-surface-2"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <MobileMenu isActive={isActive} />
        </div>
      </div>
    </header>
  );
}
