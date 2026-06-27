"use client";

import Link from "next/link";
import { useState } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";

import { useSession } from "@/lib/auth-client";

import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";
import UserMenu from "./UserMenu";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { data: session, isPending } =
    useSession();

  return (
    <>
      <header className="sticky top-0 z-50 border-b bg-white">

        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-5">

          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold"
          >
            BloodConnect
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLinks />
          </nav>

          {/* Right Side */}
          <div className="hidden md:block">
            {!isPending &&
              (session?.user ? (
                <UserMenu />
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    href="/login"
                    className="px-4 py-2 border rounded-lg"
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                  >
                    Register
                  </Link>
                </div>
              ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setOpen(!open)}
          >
            {open ? <HiXMark /> : <HiBars3 />}
          </button>

        </div>

      </header>

      <MobileMenu
        open={open}
        session={session}
      />
    </>
  );
}