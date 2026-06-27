"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const links = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Classes",
    href: "/classes",
  },
  {
    name: "Community",
    href: "/forum",
  },
];

export default function NavLinks({ mobile = false }) {
  const pathname = usePathname();

  return (
    <>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={clsx(
            "font-medium transition hover:text-blue-600",
            pathname === link.href
              ? "text-blue-600"
              : "text-gray-700",
            mobile && "py-2"
          )}
        >
          {link.name}
        </Link>
      ))}
    </>
  );
}