"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalCount, setIsOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "The week", href: "#week" },
    { label: "Clubs", href: "#clubs" },
    { label: "The board", href: "#board" },
    { label: "Shop", href: "#shop" },
    { label: "Journal", href: "#journal" },
    { label: "Membership", href: "#membership" },
    { label: "FAQ", href: "#faq" },
    { label: "Visit", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-cream/90 backdrop-blur-md py-3 shadow-sm border-b border-oxblood/10"
            : "bg-transparent py-5"
        }`}
      >
        <div
          className="w-full flex items-center justify-between"
          style={{
            paddingLeft: "var(--space-1)",
            paddingRight: "var(--space-1)",
          }}
        >
          {/* Logo */}
          <Link
            href="#"
            className="flex items-center gap-1.5 text-2xl sm:text-3xl font-serif text-crimson tracking-tight font-medium group"
          >
            <span>soft</span>
            <span className="font-bold relative">
              l
              <span className="inline-block relative">
                i
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 text-xs text-crimson animate-twinkle">
                  ✦
                </span>
              </span>
              fe
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] uppercase tracking-widest font-medium text-oxblood/80">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-crimson transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Bag Button */}
            <button
              onClick={() => setIsOpen(true)}
              className="relative p-2.5 rounded-full hover:bg-pink-soft/40 transition-colors text-oxblood"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.8]" />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-crimson text-cream text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-scale">
                  {totalCount}
                </span>
              )}
            </button>

            {/* Join CTA */}
            <a
              href="#membership"
              className="hidden sm:inline-flex btn-pill-primary text-xs py-2 px-5"
            >
              Join the club
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-oxblood hover:text-crimson transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6 stroke-[1.8]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-cream/98 backdrop-blur-xl animate-fadeIn">
          <div className="p-6 flex items-center justify-between border-b border-oxblood/10">
            <span className="font-serif text-2xl text-crimson">softlife</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-oxblood hover:text-crimson"
              aria-label="Close menu"
            >
              <X className="w-7 h-7 stroke-[1.5]" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-8 py-10 flex flex-col justify-between">
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-3xl text-oxblood hover:text-crimson transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-8 border-t border-oxblood/15 space-y-4">
              <p className="text-xs uppercase tracking-widest text-oxblood/60 font-medium">
                14 Linden Row, London W11 2QP
              </p>
              <a
                href="#membership"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full btn-pill-primary text-center justify-center"
              >
                Become a member
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
