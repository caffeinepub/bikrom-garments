import { useState, useEffect } from 'react';
import { Link, useRouter } from '@tanstack/react-router';
import { Menu, X, ShoppingBag } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop' },
  { label: 'Contact Us', path: '/contact' },
  { label: 'Refund Policy', path: '/refund-policy' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const currentPath = router.state.location.pathname;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-charcoal/98 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.6)]'
          : 'bg-charcoal/90 backdrop-blur-sm'
      }`}
    >
      {/* Top bar */}
      <div className="border-b border-charcoal-border/40">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between">
          <p className="text-cream-muted text-xs font-sans tracking-widest uppercase">
            Where your fashion becomes a trend
          </p>
          <div className="hidden md:flex items-center gap-4 text-xs text-cream-muted font-sans">
            <a href="tel:+917980363499" className="hover:text-gold transition-colors">
              +91-7980363499
            </a>
            <span className="text-charcoal-border">|</span>
            <a href="mailto:bikromdey@gmail.com" className="hover:text-gold transition-colors">
              bikromdey@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo + Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <img
              src="/assets/generated/bikrom-logo.dim_200x200.png"
              alt="Bikrom Garments Logo"
              className="h-12 w-12 rounded-full object-cover ring-1 ring-gold/40 group-hover:ring-gold transition-all duration-300"
            />
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold text-cream tracking-widest uppercase leading-tight">
              Bikrom Garments
            </h1>
            <p className="text-gold text-[10px] tracking-[0.2em] uppercase font-sans hidden sm:block">
              Premium Fashion
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-sans text-sm tracking-widest uppercase transition-colors duration-200 hover-gold-underline ${
                currentPath === link.path
                  ? 'text-gold'
                  : 'text-cream-dim hover:text-gold'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/shop"
            className="hidden md:flex items-center gap-2 bg-gold text-charcoal text-xs font-sans font-semibold tracking-widest uppercase px-4 py-2 hover:bg-gold-light transition-colors duration-200"
          >
            <ShoppingBag size={14} />
            Shop Now
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-cream hover:text-gold transition-colors p-1"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-charcoal-light border-t border-charcoal-border/40">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-sans text-sm tracking-widest uppercase py-3 px-2 border-b border-charcoal-border/20 transition-colors duration-200 ${
                  currentPath === link.path
                    ? 'text-gold'
                    : 'text-cream-dim hover:text-gold'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2 text-xs text-cream-muted font-sans">
              <a href="tel:+917980363499" className="hover:text-gold transition-colors">
                📞 +91-7980363499
              </a>
              <a href="mailto:bikromdey@gmail.com" className="hover:text-gold transition-colors">
                ✉️ bikromdey@gmail.com
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
