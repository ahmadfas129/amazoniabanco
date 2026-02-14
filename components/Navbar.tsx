'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';
import { locales } from '@/lib/i18n';

export default function Navbar() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  // Get current locale from pathname
  const currentLocale = pathname.split('/')[1] || 'pt';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: `/${currentLocale}`, label: t('home') },
    { href: `/${currentLocale}/personal`, label: t('personal') },
    { href: `/${currentLocale}/business`, label: t('business') },
    { href: `/${currentLocale}/pricing`, label: t('pricing') },
    { href: `/${currentLocale}/about`, label: t('about') },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href={`/${currentLocale}`} className="flex items-center space-x-2">
            <div className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Amazônia Banco
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === link.href ? 'text-primary' : 'text-gray-700'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Side - Language, Auth, Admin */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-primary transition-colors"
              >
                <span>{locales.find((l) => l.code === currentLocale)?.name || 'PT'}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {isLangDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 max-h-96 overflow-y-auto">
                  {locales.map((locale) => (
                    <Link
                      key={locale.code}
                      href={pathname.replace(`/${currentLocale}`, `/${locale.code}`)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-primary transition-colors"
                      onClick={() => setIsLangDropdownOpen(false)}
                    >
                      {locale.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {session ? (
              <>
                <Link
                  href={`/${currentLocale}/dashboard`}
                  className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                >
                  {t('dashboard')}
                </Link>
                {session.user.role === 'ADMIN' && (
                  <Link
                    href={`/${currentLocale}/admin`}
                    className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                  >
                    {t('admin')}
                  </Link>
                )}
                <button
                  onClick={() => signOut()}
                  className="px-4 py-2 text-sm font-medium text-white bg-gradient-primary rounded-lg hover:opacity-90 transition-opacity"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href={`/${currentLocale}/login`}
                  className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                >
                  {t('login')}
                </Link>
                <Link
                  href={`/${currentLocale}/signup`}
                  className="px-4 py-2 text-sm font-medium text-white bg-gradient-primary rounded-lg hover:opacity-90 transition-opacity"
                >
                  {t('signup')}
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {session ? (
                <>
                  <Link
                    href={`/${currentLocale}/dashboard`}
                    className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {t('dashboard')}
                  </Link>
                  {session.user.role === 'ADMIN' && (
                    <Link
                      href={`/${currentLocale}/admin`}
                      className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {t('admin')}
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      signOut();
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-left text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href={`/${currentLocale}/login`}
                    className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {t('login')}
                  </Link>
                  <Link
                    href={`/${currentLocale}/signup`}
                    className="text-sm font-medium text-white bg-gradient-primary rounded-lg px-4 py-2 hover:opacity-90 transition-opacity text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {t('signup')}
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
