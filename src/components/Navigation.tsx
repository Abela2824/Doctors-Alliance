import { Phone, Mail, Clock, MapPin, Menu, X, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed w-full z-50 bg-white border-b border-slate-200 shadow-sm">
      {/* Top emergency bar */}
      <div className="bg-primary-900 text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center font-medium">
              <Phone className="w-4 h-4 mr-2" />
              Emergency 24/7: <a href="tel:6646" className="ml-1 hover:text-primary-200 transition-colors">6646</a>
            </span>
            <span className="hidden sm:flex items-center text-primary-200">
              <Mail className="w-4 h-4 mr-2" />
              <a href="mailto:info@doctorsalliance.org" className="hover:text-white transition-colors">info@doctorsalliance.org</a>
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-4 text-primary-200">
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              Mon-Sun: 24/7
            </span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img 
                src="https://doctorsalliance.org/wp-content/uploads/2025/07/Asset-5@4x.png" 
                alt="Doctors Alliance General Hospital" 
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/" className={`font-medium transition-colors ${location.pathname === '/' ? 'text-primary-700' : 'text-slate-600 hover:text-primary-700'}`}>Home</Link>
            <Link to="/about" className={`font-medium transition-colors ${location.pathname === '/about' ? 'text-primary-700' : 'text-slate-600 hover:text-primary-700'}`}>About Us</Link>
            <Link to="/services" className={`font-medium transition-colors ${location.pathname === '/services' ? 'text-primary-700' : 'text-slate-600 hover:text-primary-700'}`}>Specialties</Link>
            <Link to="/news" className={`font-medium transition-colors ${location.pathname === '/news' ? 'text-primary-700' : 'text-slate-600 hover:text-primary-700'}`}>News</Link>
            <a href="tel:6646" className="bg-primary-700 text-white px-5 py-2 rounded-full font-semibold hover:bg-primary-800 transition-colors flex items-center">
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-slate-600 hover:text-primary-700 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-lg px-4 py-6 flex flex-col space-y-4">
            <Link to="/" className="text-slate-800 font-medium py-2 border-b border-slate-50 flex items-center justify-between" onClick={() => setIsMenuOpen(false)}>
              Home <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>
            <Link to="/about" className="text-slate-800 font-medium py-2 border-b border-slate-50 flex items-center justify-between" onClick={() => setIsMenuOpen(false)}>
              About Us <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>
            <Link to="/services" className="text-slate-800 font-medium py-2 border-b border-slate-50 flex items-center justify-between" onClick={() => setIsMenuOpen(false)}>
              Specialties <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>
            <Link to="/news" className="text-slate-800 font-medium py-2 border-b border-slate-50 flex items-center justify-between" onClick={() => setIsMenuOpen(false)}>
              News <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>
            <div className="pt-4 flex flex-col space-y-4">
              <a href="tel:6646" className="bg-primary-700 text-white text-center py-3 rounded-xl font-semibold hover:bg-primary-800 transition-all flex items-center justify-center">
                <Phone className="w-5 h-5 mr-2" />
                Call 6646 to Book
              </a>
              <a href="mailto:info@doctorsalliance.org" className="bg-slate-100 text-slate-700 flex items-center justify-center text-center py-3 rounded-xl font-medium">
                <Mail className="w-5 h-5 mr-2 text-slate-500" />
                Email Us
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
