"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./navigation.module.css";

const navItems = [
  ["/", "Home"],
  ["/about", "About"],
  ["/cases", "Cases"],
  ["/rd", "R&D"],
  ["/contact", "Contact"]
] as const;

export function Navigation() {
  const pathname = usePathname();

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/">
          Creative Producer
        </Link>
        <nav className={styles.links}>
          {navItems.map(([href, label]) => {
            const isActive = href === "/" ? pathname === href : pathname.startsWith(href);
            return (
              <Link className={isActive ? styles.active : undefined} key={href} href={href}>
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
