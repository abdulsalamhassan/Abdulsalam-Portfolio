"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";

interface MobileNavProps {
  items: { id: string; label: string }[];
  active: string;
}

export function MobileNav({ items, active }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="mobile-nav">
      <div className="mobile-nav-bar">
        <Link href="#home" className="mobile-nav-brand" onClick={() => setOpen(false)}>
          <Image src={SITE_CONFIG.profileImage} alt="" width={36} height={36} className="mobile-nav-avatar" />
          <span>{SITE_CONFIG.name}</span>
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="mobile-nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav-panel"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <nav id="mobile-nav-panel" className="mobile-nav-panel" aria-label="Mobile section navigation" hidden={!open}>
        {items.map((item) => (
          <Link
            key={item.id}
            href={`#${item.id}`}
            className={`mobile-nav-link ${active === item.id ? "is-active" : ""}`}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
