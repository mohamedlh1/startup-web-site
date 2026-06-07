"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sprout } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Platform", href: "/platform" },
    { name: "Solutions", href: "/solutions" },
    { name: "Technology", href: "/technology" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-outline-variant/30">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-16 flex justify-between items-center h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold text-2xl text-primary tracking-tight">
          <Sprout className="w-6 h-6 stroke-[2.5]" />
          <span>Agrinex</span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex space-x-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold transition-all duration-200 border-b-2 pb-1 ${
                  isActive
                    ? "text-primary border-primary"
                    : "text-text-secondary border-transparent hover:text-primary hover:border-primary/30"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            href="/contact"
            className="bg-primary text-background font-semibold text-sm px-6 py-3 rounded hover:bg-primary-hover transition-colors duration-200"
          >
            Request Demo
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-on-surface hover:text-primary focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile nav menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-0 top-20 bg-background border-b border-outline-variant/50 shadow-lg z-40 flex flex-col px-6 py-8 space-y-6 animate-fade-in">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-semibold border-l-4 pl-4 ${
                  isActive ? "text-primary border-primary font-bold" : "text-text-secondary border-transparent"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <hr className="border-outline-variant/30" />
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="w-full text-center bg-primary text-background font-semibold text-base py-4 rounded hover:bg-primary-hover transition-colors duration-200"
          >
            Request Demo
          </Link>
        </div>
      )}
    </nav>
  );
}
