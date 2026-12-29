export interface NavLink {
  href: string;
  label: string;
  /** Hash links are never "active"; only routes are. */
  isRoute: boolean;
}

export const navLinks: NavLink[] = [
  { href: "/", label: "Home", isRoute: true },
  { href: "/about", label: "About", isRoute: true },
  { href: "/work", label: "Work", isRoute: true },
  { href: "/#expertise", label: "Expertise", isRoute: false },
  { href: "/contact", label: "Contact", isRoute: true },
];
