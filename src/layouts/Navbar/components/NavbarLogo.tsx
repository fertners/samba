"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavbarLogo() {
  const pathname = usePathname();
  
  let logoText = "Sama liggéey yi";
  if (pathname === "/") {
    logoText = "Aksil Ak Jam";
  } else if (pathname === "/skills") {
    logoText = "Mën mën yi";
  } else if (pathname === "/contact") {
    logoText = "Sama jotali ci";
  }

  return (
    <Link href="/" className="text-black font-bold text-2xl tracking-tighter">
      {logoText}
    </Link>
  );
}
