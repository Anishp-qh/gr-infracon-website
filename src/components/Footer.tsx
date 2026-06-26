import Link from 'next/link';
import { Landmark, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-matte-black border-t border-charcoal-border mt-auto font-sans">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand and Description */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 flex items-center justify-center rounded-lg border border-gold-500/20 bg-graphite-gray">
                <Landmark className="w-4.5 h-4.5 text-gold-500" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold tracking-wider text-white">
                  GR <span className="text-gold-500">INFRACON</span>
                </span>
                <span className="text-[8px] uppercase tracking-[0.25em] text-neutral-400">
                  Engineering Excellence
                </span>
              </div>
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Over 12 years of structural engineering mastery, executing high-rise residential towers, corporate spaces, and large-scale turnkey infrastructure across Telangana and Andhra Pradesh.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/919441134567"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-widest text-gold-500 hover:text-white flex items-center gap-1.5 transition-colors duration-300 font-medium"
              >
                WhatsApp Chat <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm uppercase tracking-widest font-semibold text-white border-b border-charcoal-border pb-4 mb-6">
              Navigation
            </h3>
            <ul className="flex flex-col gap-3.5">
              <li>
                <Link href="/" className="text-sm text-neutral-400 hover:text-gold-400 transition-colors duration-300">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-neutral-400 hover:text-gold-400 transition-colors duration-300">
                  About Leadership
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-neutral-400 hover:text-gold-400 transition-colors duration-300">
                  Our Engineering Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-sm text-neutral-400 hover:text-gold-400 transition-colors duration-300">
                  Featured Projects Portfolio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-neutral-400 hover:text-gold-400 transition-colors duration-300">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Projects */}
          <div>
            <h3 className="text-sm uppercase tracking-widest font-semibold text-white border-b border-charcoal-border pb-4 mb-6">
              Flagship Projects
            </h3>
            <ul className="flex flex-col gap-3.5">
              <li>
                <Link href="/projects/vasavi-urban" className="text-sm text-neutral-400 hover:text-gold-400 transition-colors duration-300 flex items-center justify-between group">
                  <span>Vasavi Urban (Bachupally)</span>
                  <span className="text-[10px] bg-gold-500/10 text-gold-400 px-1.5 py-0.5 rounded-sm">70% Completed</span>
                </Link>
              </li>
              <li>
                <Link href="/projects/vajra-west-city" className="text-sm text-neutral-400 hover:text-gold-400 transition-colors duration-300 flex items-center justify-between group">
                  <span>Vajra West City (Kollur)</span>
                  <span className="text-[10px] bg-charcoal-light text-neutral-300 px-1.5 py-0.5 rounded-sm">Ongoing</span>
                </Link>
              </li>
              <li>
                <Link href="/projects/world-of-gardens" className="text-sm text-neutral-400 hover:text-gold-400 transition-colors duration-300 flex items-center justify-between group">
                  <span>World of Gardens (Bengaluru)</span>
                  <span className="text-[10px] bg-charcoal-light text-neutral-300 px-1.5 py-0.5 rounded-sm">Ongoing</span>
                </Link>
              </li>
              <li>
                <Link href="/projects/myhome-ankura" className="text-sm text-neutral-400 hover:text-gold-400 transition-colors duration-300 flex items-center justify-between group">
                  <span>Myhome Ankura (Tellapur)</span>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded-sm">Completed</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm uppercase tracking-widest font-semibold text-white border-b border-charcoal-border pb-4 mb-6">
              Headquarters
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3 text-sm text-neutral-400">
                <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  GR Infracon Pvt. Ltd.,<br />
                  Plot No. 48, Bachupally Site Office,<br />
                  Hyderabad, Telangana, India.
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-neutral-400">
                <Phone className="w-4.5 h-4.5 text-gold-500 shrink-0" />
                <a href="tel:+919441134567" className="hover:text-gold-400 transition-colors">
                  +91 94411 34567
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-neutral-400">
                <Mail className="w-4.5 h-4.5 text-gold-500 shrink-0" />
                <a href="mailto:brahmaji@grinfra.co.in" className="hover:text-gold-400 transition-colors break-all">
                  brahmaji@grinfra.co.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-charcoal-border mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-500">
            &copy; {currentYear} GR Infracon Pvt. Ltd. All rights reserved. 
          </p>
          <div className="flex items-center gap-6">
            <Link href="/admin" className="text-xs text-neutral-500 hover:text-gold-400 transition-colors">
              Employee Portal
            </Link>
            <span className="text-neutral-700">|</span>
            <span className="text-xs text-neutral-500">
              Made with precision & engineering excellence
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
