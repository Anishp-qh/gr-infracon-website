'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Landmark } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-4 bg-matte-black/90 backdrop-blur-md border-b border-charcoal-border shadow-lg shadow-black/40'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center rounded-lg border border-gold-500/20 bg-graphite-gray group-hover:border-gold-500/50 transition-all duration-300">
            <Landmark className="w-5 h-5 text-gold-500 group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute inset-0 rounded-lg bg-gold-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg lg:text-xl font-bold tracking-wider text-white">
              GR <span className="text-gold-500">INFRACON</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-400 font-sans">
              Engineering Excellence
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium font-sans uppercase tracking-widest hover:text-gold-400 transition-colors duration-300 relative py-1 ${
                isActive(link.href) ? 'text-gold-500' : 'text-neutral-300'
              }`}
            >
              {link.name}
              {isActive(link.href) && (
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-gold-500 to-gold-300" />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/admin"
            className="text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-300"
          >
            Admin Panel
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2.5 text-xs uppercase tracking-widest font-semibold border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-matte-black transition-all duration-300 rounded-sm"
          >
            Request a Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-neutral-400 hover:text-white focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 top-[73px] bg-matte-black/98 border-t border-charcoal-border z-40 transition-transform duration-500 md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex flex-col p-8 gap-6 h-full">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-lg font-serif tracking-wide hover:text-gold-400 transition-colors duration-300 ${
                isActive(link.href) ? 'text-gold-500 border-l-2 border-gold-500 pl-3' : 'text-neutral-300 pl-3'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-[1px] bg-charcoal-border my-4" />
          <Link
            href="/admin"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-sm uppercase tracking-widest text-neutral-400 pl-3 hover:text-white"
          >
            Admin Dashboard
          </Link>
          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-4 px-6 py-4 text-center text-sm uppercase tracking-widest font-semibold bg-gold-500 text-matte-black hover:bg-gold-400 transition-all duration-300 rounded-sm"
          >
            Request a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
