"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDialog } from "@/hooks/use-dialog";
import { navLinks } from "./nav-links";

interface MobileMenuProps {
  isActive: (href: string, isRoute: boolean) => boolean;
}

export function MobileMenu({ isActive }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [renderedPath, setRenderedPath] = useState(pathname);

  useDialog({ open, onClose: () => setOpen(false), containerRef: panelRef });

  // Browser back/forward changes the route without a link click, so the panel
  // is closed by adjusting state during render rather than from an effect.
  if (renderedPath !== pathname) {
    setRenderedPath(pathname);
    setOpen(false);
  }

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={open}
        className="glass grid size-10 place-items-center rounded-full"
      >
        <Menu aria-hidden strokeWidth={1.75} className="size-[1.125rem] text-fg" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-bg/80 backdrop-blur-sm"
            />
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="glass absolute inset-x-4 top-4 overflow-hidden rounded-3xl p-3"
            >
              <div className="flex items-center justify-between px-3 pt-1 pb-3">
                <p className="label-mono">Menu</p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-fg"
                >
                  <X aria-hidden strokeWidth={1.75} className="size-[1.125rem]" />
                </button>
              </div>
              <ul className="flex flex-col">
                {navLinks.map((link) => {
                  const active = isActive(link.href, link.isRoute);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex min-h-12 items-center rounded-2xl px-3 font-display text-lg transition-colors",
                          active ? "bg-surface-2 text-fg" : "text-muted hover:text-fg",
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
