"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ShoppingBag, Search, Menu, X, Heart, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "New Arrivals", href: "/shop?category=new" },
    { label: "Dresses", href: "/shop?category=Dresses" },
    { label: "Tops", href: "/shop?category=Tops" },
    { label: "Bottoms", href: "/shop?category=Bottoms" },
    { label: "Sets", href: "/shop?category=Sets" },
    { label: "Accessories", href: "/shop?category=Accessories" },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-brand-black text-white text-center py-2 px-4">
        <p className="text-xs tracking-widest uppercase">
          Free shipping on orders over $150 &nbsp;|&nbsp; Use code{" "}
          <span className="text-brand-gold font-medium">KENAVELLA10</span> for 10% off
        </p>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          isScrolled ? "shadow-md" : "border-b border-brand-border"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-brand-black"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="font-serif text-2xl md:text-3xl font-semibold text-brand-black tracking-wide absolute left-1/2 -translate-x-1/2 md:static md:left-auto md:translate-x-0"
            >
              Kena Vella
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-xs font-medium tracking-widest uppercase text-brand-gray hover:text-brand-black transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-3 md:space-x-4">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-1.5 text-brand-gray hover:text-brand-black transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <button
                className="p-1.5 text-brand-gray hover:text-brand-black transition-colors hidden md:block"
                aria-label="Wishlist"
              >
                <Heart size={20} />
              </button>
              <button
                className="p-1.5 text-brand-gray hover:text-brand-black transition-colors hidden md:block"
                aria-label="Account"
              >
                <User size={20} />
              </button>
              <Link
                href="/cart"
                className="relative p-1.5 text-brand-gray hover:text-brand-black transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {cart.totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-gold text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-medium">
                    {cart.totalItems > 9 ? "9+" : cart.totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Search Bar */}
          {isSearchOpen && (
            <div className="border-t border-brand-border py-4">
              <div className="relative max-w-xl mx-auto">
                <Search
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray"
                />
                <input
                  type="text"
                  placeholder="Search for pieces..."
                  className="w-full pl-10 pr-4 py-2.5 border border-brand-border text-sm focus:outline-none focus:border-brand-black transition-colors"
                  autoFocus
                />
              </div>
            </div>
          )}
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-brand-border bg-white">
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="block text-sm font-medium tracking-widest uppercase text-brand-black py-2 border-b border-brand-border last:border-0"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center space-x-6 pt-2">
                <button className="flex items-center space-x-2 text-sm text-brand-gray">
                  <Heart size={18} />
                  <span>Wishlist</span>
                </button>
                <button className="flex items-center space-x-2 text-sm text-brand-gray">
                  <User size={18} />
                  <span>Account</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
