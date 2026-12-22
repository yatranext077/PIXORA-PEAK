import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Logo } from './Logo';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Technologies', href: '#technologies', id: 'technologies' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

interface NavbarProps {
  onOpenQuote: (service?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
      if (!isHomePage) return;

      const scrollPos = window.scrollY + 130;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHomePage]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const targetId = href.replace('#', '');

    if (!isHomePage) {
      navigate('/');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }

    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled || !isHomePage || mobileOpen
          ? 'bg-[#1D1B18]/96 backdrop-blur-md border-b border-[#C5965E]/25 shadow-[0_6px_28px_rgba(0,0,0,0.28)]'
          : 'bg-[#1D1B18]/80 backdrop-blur-sm border-b border-[#E4DDD1]/12'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Left: Custom PIXORAPEAK Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5965E] rounded-lg"
            aria-label="PIXORAPEAK PRIVATE LIMITED Home"
          >
            <Logo variant="light" size="sm" showSubtext={true} />
          </a>

          {/* Center/Right Desktop Navigation with Active Scrollspy */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                (isHomePage && activeSection === link.id) ||
                (!isHomePage && location.pathname === '/faq' && link.id === 'faq');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'text-[#DDA96F]'
                      : 'text-[#F7F3EC]/85 hover:text-[#DDA96F]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#C5965E]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Interactive Quote CTA */}
          <div className="hidden lg:flex items-center">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#B88A5A] px-5 py-2.5 text-sm font-semibold text-[#1D1B18] transition-colors duration-200 hover:bg-[#F7F3EC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F3EC]"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2.5 text-[#F7F3EC] hover:bg-[#2B2823] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5965E]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#1D1B18] border-t border-[#C5965E]/20 shadow-xl">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-col gap-1.5"
          >
            {NAV_LINKS.map((link) => {
              const isActive = isHomePage && activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#2B2823] text-[#DDA96F]'
                      : 'text-[#F7F3EC] hover:bg-[#2B2823] hover:text-[#DDA96F]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#F7F3EC]/12">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#B88A5A] px-5 py-3 text-sm font-semibold text-[#1D1B18] hover:bg-[#F7F3EC] transition-colors"
              >
                Get a Quote
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
