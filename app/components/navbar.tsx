'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { ArrowUpRight, Menu, Moon, Sun, X, Terminal } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const home = pathname === '/';
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  useEffect(() => {
    // Theme resolution is only available after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [open]);
  const links = home
    ? [
        { href: '#about', label: 'About' },
        { href: '#projects', label: 'Work' },
        { href: '#experience', label: 'Experience' },
        { href: '#certificates', label: 'Certificates' },
      ]
    : [
        { href: '/projects', label: 'Projects' },
        { href: '/experience', label: 'Experience' },
        { href: '/certificate', label: 'Certificates' },
      ];
  return (
    <header className="public-nav">
      <nav className="public-container nav-inner" aria-label="Main navigation">
        <Link
          href="/"
          className="public-wordmark"
          onClick={() => setOpen(false)}
        >
          <span className="wordmark-badge">
            <Terminal size={18} />
          </span>
          <span>
            Nerd Dev<span className="wordmark-dot">.</span>
          </span>
        </Link>
        <div className="nav-desktop">
          {links.map((link) =>
            link.href.startsWith('#') ? (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? 'page' : undefined}
              >
                {link.label}
              </Link>
            )
          )}
        </div>
        <div className="nav-actions">
          <button
            type="button"
            className="nav-icon"
            aria-label={
              mounted && resolvedTheme === 'dark'
                ? 'Switch to light theme'
                : 'Switch to dark theme'
            }
            onClick={() =>
              setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
            }
          >
            {mounted && resolvedTheme === 'dark' ? (
              <Sun size={18} />
            ) : (
              <Moon size={18} />
            )}
          </button>
          <a
            className="nav-contact"
            href={home ? '#contact' : '/#contact'}
            aria-label="Go to contact section"
          >
            Let’s talk <ArrowUpRight size={16} />
          </a>
          <button
            type="button"
            className="nav-icon nav-menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="public-mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && (
          <div id="public-mobile-menu" className="nav-mobile">
            {links.map((link) =>
              link.href.startsWith('#') ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                  <ArrowUpRight size={17} />
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                  <ArrowUpRight size={17} />
                </Link>
              )
            )}
            <a
              href={home ? '#contact' : '/#contact'}
              onClick={() => setOpen(false)}
            >
              Contact
              <ArrowUpRight size={17} />
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
