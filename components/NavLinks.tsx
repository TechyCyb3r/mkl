"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Projects", "/projects"], ["Contact", "/contact"], ["Careers", "/careers"]] as const;

function NavigationLinks({ currentPath, mobile = false, mobileOpen = false }: { currentPath: string; mobile?: boolean; mobileOpen?: boolean }) {
  return <nav id={mobile ? "mobile-navigation" : undefined} className={mobile ? `mobile-nav-panel${mobileOpen ? " is-open" : ""}` : "desktop-nav"} aria-label={mobile ? "Mobile navigation" : "Main navigation"} aria-hidden={mobile ? !mobileOpen : undefined} inert={mobile ? !mobileOpen : undefined}>
    {mobile && <div className="mobile-nav-heading"><span>Explore MK&amp;L</span></div>}
    {links.map(([name, href]) => {
      const active = currentPath === href;
      return <Link href={href} key={href} className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined}><span>{name}</span>{mobile && <span className="mobile-nav-arrow" aria-hidden="true">↗</span>}</Link>;
    })}
  </nav>;
}

export default function NavLinks() {
  const pathname = usePathname() ?? "/";
  const currentPath = pathname.replace(/\/+$/, "") || "/";
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const mobileNavRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnPageClick = (event: MouseEvent) => {
      const mobileNav = mobileNavRef.current;
      const toggle = mobileNav?.querySelector("button");
      if (!mobileNavOpen || (event.target instanceof Node && toggle?.contains(event.target))) return;
      setMobileNavOpen(false);
    };
    const closeOnScroll = () => setMobileNavOpen(false);

    document.addEventListener("click", closeOnPageClick);
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    return () => {
      document.removeEventListener("click", closeOnPageClick);
      window.removeEventListener("scroll", closeOnScroll);
    };
  }, [mobileNavOpen]);

  return <>
    <NavigationLinks currentPath={currentPath} />
    <div ref={mobileNavRef} className={`mobile-nav${mobileNavOpen ? " is-open" : ""}`}>
      <button className="mobile-nav-toggle" type="button" aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileNavOpen} aria-controls="mobile-navigation" onClick={() => setMobileNavOpen((open) => !open)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14"/><path d="M5 12h10"/><path d="M5 17h14"/></svg></button>
      <NavigationLinks currentPath={currentPath} mobile mobileOpen={mobileNavOpen} />
    </div>
  </>;
}
