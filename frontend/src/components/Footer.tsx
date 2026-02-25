import { Link } from '@tanstack/react-router';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';
import { SiFacebook, SiInstagram } from 'react-icons/si';

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = typeof window !== 'undefined' ? encodeURIComponent(window.location.hostname) : 'bikrom-garments';

  return (
    <footer className="bg-charcoal border-t border-charcoal-border/40">
      {/* Gold divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/generated/bikrom-logo.dim_200x200.png"
                alt="Bikrom Garments Logo"
                className="h-14 w-14 rounded-full object-cover ring-1 ring-gold/40"
              />
              <div>
                <h2 className="font-serif text-base font-bold text-cream tracking-widest uppercase">
                  Bikrom Garments
                </h2>
                <p className="text-gold text-[10px] tracking-[0.15em] uppercase font-sans">
                  Premium Fashion
                </p>
              </div>
            </div>
            <p className="text-cream-muted text-sm font-serif leading-relaxed mb-5 italic">
              "Where your fashion becomes a trend."
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/share/1KeEphCQAY/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center border border-charcoal-border hover:border-gold hover:text-gold text-cream-muted transition-all duration-200"
                aria-label="Facebook"
              >
                <SiFacebook size={16} />
              </a>
              <a
                href="https://www.instagram.com/bikrom_garments?igsh=OWNmMjJuOTA0Mjc5"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center border border-charcoal-border hover:border-gold hover:text-gold text-cream-muted transition-all duration-200"
                aria-label="Instagram"
              >
                <SiInstagram size={16} />
              </a>
              <a
                href="tel:+917980363499"
                className="w-9 h-9 flex items-center justify-center border border-charcoal-border hover:border-gold hover:text-gold text-cream-muted transition-all duration-200"
                aria-label="Phone"
              >
                <Phone size={16} />
              </a>
              <a
                href="mailto:bikromdey@gmail.com"
                className="w-9 h-9 flex items-center justify-center border border-charcoal-border hover:border-gold hover:text-gold text-cream-muted transition-all duration-200"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-sm font-semibold text-gold tracking-[0.2em] uppercase mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'Shop Collections', path: '/shop' },
                { label: 'Contact Us', path: '/contact' },
                { label: 'Refund Policy', path: '/refund-policy' },
                { label: 'Privacy Policy', path: '/privacy-policy' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-cream-muted text-sm font-sans hover:text-gold transition-colors duration-200 hover-gold-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-serif text-sm font-semibold text-gold tracking-[0.2em] uppercase mb-5">
              Collections
            </h3>
            <ul className="space-y-3">
              {['Shirts', 'Jeans', 'T-Shirts', 'Blazers', 'Jackets', 'Hoodies', 'Trackpants', 'Cargo Joggers'].map((item) => (
                <li key={item}>
                  <Link
                    to="/shop"
                    className="text-cream-muted text-sm font-sans hover:text-gold transition-colors duration-200 hover-gold-underline"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-sm font-semibold text-gold tracking-[0.2em] uppercase mb-5">
              Visit Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <p className="text-cream-muted text-sm font-sans leading-relaxed">
                  Sonarpur Bazar, Hazari Market 1st Floor,<br />
                  Near New Vishal Garments,<br />
                  Kolkata - 700150
                </p>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gold shrink-0" />
                <a
                  href="tel:+917980363499"
                  className="text-cream-muted text-sm font-sans hover:text-gold transition-colors"
                >
                  +91-7980363499
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gold shrink-0" />
                <a
                  href="mailto:bikromdey@gmail.com"
                  className="text-cream-muted text-sm font-sans hover:text-gold transition-colors"
                >
                  bikromdey@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-charcoal-border/30">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-cream-muted text-xs font-sans tracking-wide">
            © {year} Bikrom Garments. All rights reserved.
          </p>
          <p className="text-cream-muted text-xs font-sans flex items-center gap-1">
            Built with <Heart size={12} className="text-gold fill-gold" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
