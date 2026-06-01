import { MapPin, Phone, Mail, Clock, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-white text-slate-600 py-16 sm:py-20 border-t border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8 mb-12">
          
          <div className="lg:col-span-1">
             <div className="flex flex-col mb-6">
              <img 
                src="https://doctorsalliance.org/wp-content/uploads/2025/07/Asset-5@4x.png" 
                alt="Doctors Alliance General Hospital" 
                className="h-12 w-auto object-contain object-left"
              />
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              Trusted medical care powered by Ethiopia's finest doctors. Providing essential 24/7 care for our patients.
            </p>
          </div>

          <div>
            <h4 className="text-slate-800 font-bold mb-6 font-display">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-primary-700 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-primary-700 transition-colors">Departments</Link></li>
              <li><Link to="/news" className="hover:text-primary-700 transition-colors">News & Articles</Link></li>
              <li><a href="tel:6646" className="hover:text-primary-700 transition-colors text-primary-600">Book Appointment</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-800 font-bold mb-6 font-display">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-primary-600 mr-3 shrink-0" />
                <div>
                  <a href="tel:6646" className="font-bold text-slate-800 hover:text-primary-700 transition-colors block">6646 (Emergency 24/7)</a>
                </div>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 text-primary-600 mr-3 shrink-0" />
                <a href="mailto:info@doctorsalliance.org" className="hover:text-primary-700 transition-colors break-all">info@doctorsalliance.org</a>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-primary-600 mr-3 shrink-0" />
                <span>Addis Ababa, Ethiopia</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-800 font-bold mb-6 font-display">Partner Network</h4>
            <p className="text-sm text-slate-500 mb-4 leading-relaxed">
              Affiliated with local government health bureaus, medical universities, and health tech NGOs to ensure strategic vision.
            </p>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Doctors Alliance General Hospital. All rights reserved.</p>
          <p className="flex items-center">
             Built with <Heart className="w-4 h-4 mx-1 text-red-500" /> for Ethiopian Healthcare
          </p>
        </div>
      </div>
    </footer>
  );
}
