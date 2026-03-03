import { Menu, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import churchLogo from '../assets/logo-church.png';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Ministries', href: '#ministries' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-dark from-church-primary/95 to-church-primaryDark/95 backdrop-blur-md border-b border-church-accent/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-14 md:h-20">
        <div className="flex items-center gap-2">
          <img src={churchLogo} alt="Church Logo" className="w-10 h-10 md:w-12 md:h-12" />
          <a href="#" className="font-serif text-lg md:text-xl font-semibold text-church-light tracking-tight">
            Jesus The Way Truth Life Ministries
          </a>
        </div>
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2.5 text-church-light/85 hover:text-church-light text-sm font-medium rounded-xl hover:bg-church-accent/20 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          aria-label="Toggle menu"
          className="md:hidden p-2.5 text-church-light rounded-xl hover:bg-church-accent/20 transition-colors"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="w-6 h-6" strokeWidth={2} /> : <Menu className="w-6 h-6" strokeWidth={2} />}
        </button>
      </div>
      {open && (
        <div ref={menuRef} className="md:hidden absolute top-full left-0 right-0 bg-gradient-dark from-church-primary to-church-primaryDark backdrop-blur-md border-t border-church-accent/20 py-4 px-5 rounded-b-2xl animate-fade-in">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-3 px-4 text-church-light/90 hover:text-church-light hover:bg-church-accent/15 rounded-xl font-medium transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
