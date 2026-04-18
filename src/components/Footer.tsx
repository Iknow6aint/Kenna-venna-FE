import Link from "next/link";
import { Instagram, Facebook, Twitter, Youtube, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const shopLinks = [
    { label: "New Arrivals", href: "/shop?category=new" },
    { label: "Dresses", href: "/shop?category=Dresses" },
    { label: "Tops", href: "/shop?category=Tops" },
    { label: "Bottoms", href: "/shop?category=Bottoms" },
    { label: "Sets", href: "/shop?category=Sets" },
    { label: "Accessories", href: "/shop?category=Accessories" },
  ];

  const helpLinks = [
    { label: "Size Guide", href: "#" },
    { label: "Shipping & Returns", href: "#" },
    { label: "FAQs", href: "#" },
    { label: "Care Guide", href: "#" },
    { label: "Contact Us", href: "#" },
  ];

  const companyLinks = [
    { label: "Our Story", href: "#" },
    { label: "Sustainability", href: "#" },
    { label: "Artisan Partners", href: "#" },
    { label: "Press", href: "#" },
    { label: "Careers", href: "#" },
  ];

  return (
    <footer className="bg-brand-black text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-medium mb-2">
                Join the Kena Vella Circle
              </h3>
              <p className="text-white/60 text-sm">
                Be the first to discover new collections and exclusive offers.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 md:min-w-[400px]">
              <div className="relative flex-1">
                <Mail
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
                />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 text-sm text-white placeholder-white/40 focus:outline-none focus:border-brand-gold transition-colors"
                />
              </div>
              <button className="btn-gold whitespace-nowrap text-xs">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-serif text-2xl font-semibold tracking-wide">
              Kena Vella
            </Link>
            <p className="mt-4 text-white/60 text-sm leading-relaxed">
              Celebrating African heritage through contemporary luxury fashion. Each piece tells a story of culture, craftsmanship, and elegance.
            </p>
            <div className="flex items-center space-x-4 mt-6">
              <a href="#" aria-label="Instagram" className="text-white/60 hover:text-brand-gold transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Facebook" className="text-white/60 hover:text-brand-gold transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" aria-label="Twitter" className="text-white/60 hover:text-brand-gold transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" aria-label="YouTube" className="text-white/60 hover:text-brand-gold transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-xs font-medium tracking-widest uppercase text-brand-gold mb-5">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="text-xs font-medium tracking-widest uppercase text-brand-gold mb-5">Help</h4>
            <ul className="space-y-3">
              {helpLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-medium tracking-widest uppercase text-brand-gold mb-5">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs">
              &copy; {currentYear} Kena Vella. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <Link href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-xs text-white/40 hover:text-white/70 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
