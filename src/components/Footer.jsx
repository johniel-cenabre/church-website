import churchLogo from '../assets/logo-church.png';
import { Facebook } from 'lucide-react';
import streetLogo from '../assets/logo-street.png';
import bibleLogo from '../assets/logo-bible.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-dark from-church-primaryDark to-church-primary text-church-light/85 py-16 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10">
          <div className="flex items-center gap-2">
            <img src={churchLogo} alt="Church Logo" className="w-12 h-12" />
            <p className="font-serif text-lg md:text-xl font-semibold text-church-light tracking-tight">Jesus The Way Truth Life Ministries</p>
          </div>
          <nav className="flex flex-wrap gap-x-8 gap-y-2">
            <a href="#about" className="text-xs font-medium text-church-light/80 hover:text-church-light transition-colors">About</a>
            <a href="#services" className="text-xs font-medium text-church-light/80 hover:text-church-light transition-colors">Services</a>
            <a href="#ministries" className="text-xs font-medium text-church-light/80 hover:text-church-light transition-colors">Ministries</a>
            <a href="#events" className="text-xs font-medium text-church-light/80 hover:text-church-light transition-colors">Events</a>
            <a href="#contact" className="text-xs font-medium text-church-light/80 hover:text-church-light transition-colors">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <img src={streetLogo} alt="Street Logo" className="w-12 h-12 saturate-0" />
            <img src={bibleLogo} alt="Bible Logo" className="w-12 h-12 saturate-0" />
            <a href="https://www.facebook.com/jesusthewaytruthlifeministries1122" className="text-church-light/80 hover:text-church-light transition-colors">
              <Facebook className="w-10 h-10" strokeWidth={2} />
            </a>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-church-accent/20 text-center text-xs text-church-light/55">
          <p>© {currentYear} Jesus The Way Truth Life Ministries. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
