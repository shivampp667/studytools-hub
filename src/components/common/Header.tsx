import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calculator, Search, Menu, X, FileText, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { ThemeToggle } from './ThemeToggle';
import { SearchModal } from './SearchModal';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 dark:bg-[#150a1f]/95 backdrop-blur-md shadow-sm border-[#efc9b3] dark:border-[#43275c] py-1.5'
            : 'bg-white dark:bg-[#150a1f] border-[#efc9b3] dark:border-[#43275c] py-2.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* LEFT: Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#d9381e] text-white flex items-center justify-center shadow-sm group-hover:bg-[#b92c14] transition-colors">
              <Calculator className="w-4 h-4" />
            </div>
            <span className="text-base font-bold text-[#2a1020] dark:text-[#fff1ea] tracking-tight">
              StudyTools<span className="text-[#d9381e] dark:text-[#ff9a7a]"> Hub</span>
            </span>
          </Link>

          {/* CENTER: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            {SITE_CONFIG.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm transition-colors py-1 ${
                    active
                      ? 'text-[#d9381e] dark:text-[#ff9a7a] font-semibold'
                      : 'text-[#6a4558] dark:text-[#d0b4c4] hover:text-[#2a1020] dark:hover:text-[#fff1ea] font-medium'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: Action Items */}
          <div className="flex items-center gap-2.5">
            {/* Search Trigger with Ctrl K */}
            <button
              onClick={() => setSearchModalOpen(true)}
              type="button"
              className="flex items-center gap-2.5 px-3 py-1.5 text-xs text-[#6a4558] dark:text-[#d0b4c4] bg-[#fff4ec] dark:bg-[#20102f] hover:bg-slate-200/70 dark:hover:bg-[#182234] rounded-lg transition-colors border border-[#efc9b3] dark:border-[#43275c] group"
              aria-label="Search Calculators and Tools"
            >
              <Search className="w-3.5 h-3.5 text-[#6a4558] dark:text-[#d0b4c4] group-hover:text-[#d9381e] dark:group-hover:text-[#ff9a7a] transition-colors" />
              <span className="hidden sm:inline">Search...</span>
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:text-slate-400 bg-white dark:bg-[#150a1f] rounded border border-slate-200 dark:border-slate-700 shadow-2xs">
                Ctrl K
              </kbd>
            </button>

            {/* Dark Mode Toggle */}
            <ThemeToggle />

            {/* Primary Header CTA: Build Resume */}
            <Link to="/resume-builder" className="hidden sm:block">
              <Button size="sm" variant="primary" icon={<FileText className="w-3.5 h-3.5" />}>
                Build Resume
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="md:hidden p-1.5 rounded-lg text-[#6a4558] dark:text-[#d0b4c4] hover:bg-[#fff4ec] dark:hover:bg-[#20102f] transition-colors border border-transparent hover:border-[#efc9b3] dark:hover:border-[#43275c]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#2a1020] dark:text-[#fff1ea]" /> : <Menu className="w-5 h-5 text-[#2a1020] dark:text-[#fff1ea]" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#efc9b3] dark:border-[#43275c] bg-white dark:bg-[#150a1f] px-4 pt-3 pb-5 space-y-1.5 animate-in slide-in-from-top-1 mt-1.5">
            {SITE_CONFIG.navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3.5 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive(link.href)
                    ? 'text-[#d9381e] dark:text-[#ff9a7a] bg-[#fff4ec] dark:bg-[#20102f] font-semibold'
                    : 'text-[#2a1020] dark:text-[#fff1ea] hover:bg-[#fff4ec] dark:hover:bg-[#20102f]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-2">
              <Link to="/resume-builder" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full" size="md" variant="primary" icon={<FileText className="w-4 h-4" />}>
                  Build Resume
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
    </>
  );
};
