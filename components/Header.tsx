'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'Services', href: '/services' },
  { name: 'Collaboration', href: '/collaborations' },
  { name: 'Careers', href: '/careers' },
  { name: 'Blogs', href: '/blogs' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close mobile menu on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    }
    if (mobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-4 left-0 w-full z-50 px-4 pointer-events-none">
      <div ref={headerRef} className="mx-auto w-full max-w-md sm:max-w-xl lg:w-fit lg:max-w-5xl pointer-events-auto">
        <div className="flex items-center justify-between lg:justify-center lg:gap-6 h-14 sm:h-16 px-4 sm:px-6 rounded-full bg-[#06132B]/95 backdrop-blur-md border border-blue-300/15 shadow-xl shadow-[#06132B]/30 transition-all duration-300">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center" onClick={() => setMobileMenuOpen(false)}>
              <Image
                src="/logo.png"
                alt="Acutix Logo"
                width={80}
                height={68}
                priority
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold transition-all duration-200 ${isActive
                    ? 'bg-white/15 text-white shadow-inner'
                    : 'text-neutral-300 hover:text-white hover:bg-white/10'
                    }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center p-2 rounded-full border border-white/15 bg-white/10 text-neutral-200 hover:text-white hover:bg-white/15 focus:outline-none transition duration-150"
              aria-label="Main menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 rounded-3xl bg-[#06132B]/95 backdrop-blur-lg border border-blue-300/15 shadow-2xl shadow-[#06132B]/35 p-3">
            <div className="space-y-1">
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`block px-4 py-2.5 rounded-full text-sm font-semibold transition-colors duration-150 text-center ${isActive
                      ? 'bg-white/15 text-white'
                      : 'text-neutral-300 hover:text-white hover:bg-white/10'
                      }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
