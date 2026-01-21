"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { navLinks, mobileMenuAnimationConfig } from "../config";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  
  if (!isOpen) return null;

  return (
    <motion.div
      initial={mobileMenuAnimationConfig.initial}
      animate={mobileMenuAnimationConfig.animate}
      exit={mobileMenuAnimationConfig.exit}
      className="md:hidden bg-white"
    >
      <div className="w-full mx-auto px-4 md:px-8 lg:px-12 xl:px-16 py-8">
        <nav className="flex flex-col space-y-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`py-2 text-2xl font-light transition-colors ${
                  isActive
                    ? "text-black font-semibold"
                    : "text-neutral-600 hover:text-black"
                }`}
                onClick={onClose}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className={`border border-black px-5 py-3 text-sm uppercase tracking-widest transition-colors w-full mt-4 text-center inline-block ${
              pathname === "/contact"
                ? "bg-black text-white"
                : "hover:bg-black hover:text-white"
            }`}
            onClick={onClose}
          >
            Contact
          </Link>
        </nav>
      </div>
    </motion.div>
  );
}
