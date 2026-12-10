"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Programs", href: "/programs" },
    { name: "Services", href: "/services" },
    { name: "Get Involved", href: "/get-involved" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-sm text-gray-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-2 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <img
            src="/images/logo.jpg"
            alt="Borderless Care Foundation — Compassion Without Boarders"
            className="h-20 w-48 object-contain object-left sm:h-24 sm:w-64 lg:h-28 lg:w-72"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex lg:items-center lg:gap-7">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="whitespace-nowrap text-sm font-semibold text-gray-700 transition hover:text-brand-500"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA Button (Desktop) */}
        <div className="hidden lg:block shrink-0">
          <Link
            href="/get-involved"
            className="whitespace-nowrap rounded-full bg-accent-500 px-6 py-2.5 text-sm font-bold text-brand-950 shadow-sm transition hover:bg-accent-400"
          >
            Donate Now
          </Link>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-gray-700"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile / Tablet Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 shadow-lg">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-semibold text-gray-700 hover:text-brand-500"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/get-involved"
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-full bg-accent-500 px-6 py-3 text-center text-sm font-bold text-brand-950 shadow-sm transition hover:bg-accent-400"
            >
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}