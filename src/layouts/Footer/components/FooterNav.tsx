"use client";

import Link from "next/link";
import { footerNavLinks } from "../config";

export function FooterNav() {
  return (
    <nav className="flex gap-6">
      {footerNavLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-neutral-600 hover:text-black transition-colors text-sm"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
