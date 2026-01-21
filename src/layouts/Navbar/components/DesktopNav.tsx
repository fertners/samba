"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "../config";

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <>
      <nav className="hidden md:flex items-center space-x-8">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors text-sm uppercase tracking-widest ${
                isActive
                  ? "text-black font-semibold border-b-2 border-black"
                  : "text-neutral-600 hover:text-black"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="hidden md:block">
        <Link
          href="/contact"
          className={`border border-black px-5 py-2 text-sm uppercase tracking-widest transition-colors inline-block ${
            pathname === "/contact"
              ? "bg-black text-white"
              : "hover:bg-black hover:text-white"
          }`}
        >
          Contact
        </Link>
      </div>
    </>
  );
}
