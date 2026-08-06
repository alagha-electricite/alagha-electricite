import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t-[3px] border-gold pt-12 pb-6 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          {/* Left Side */}
          <div className="mb-8 md:mb-0">
            <h2 className="text-gold text-2xl font-bold mb-4 tracking-wider">ALAGHA ÉLECTRICITÉ</h2>
            <div className="space-y-3">
              <div className="flex items-center text-white text-sm">
                <MapPin className="text-gold mr-3 h-4 w-4" />
                <span>Dives-Sur-Mer</span>
              </div>
              <div className="flex items-center text-white text-sm">
                <Phone className="text-gold mr-3 h-4 w-4" />
                <span>06 29 16 26 35</span>
              </div>
              <div className="flex items-center text-white text-sm">
                <Mail className="text-gold mr-3 h-4 w-4" />
                <span>alagha.elec@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Right Side - Social Icons */}
          <div className="flex items-center">
            <a href="https://www.facebook.com/AlaghaElectricite/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="https://www.instagram.com/AlaghaElectricite/" target="_blank" rel="noopener noreferrer" className="social-icon">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.youtube.com/@AlaghaElectricite" target="_blank" rel="noopener noreferrer" className="social-icon">
              <i className="fab fa-youtube"></i>
            </a>
            <a href="https://tiktok.com/@AlaghaElectricite" target="_blank" rel="noopener noreferrer" className="social-icon">
              <i className="fab fa-tiktok"></i>
            </a>
          </div>
        </div>

        {/* Smooth Line */}
        <div className="w-full h-px bg-gold/30 mb-6"></div>

        {/* Copyright */}
        <div className="text-center text-white/60 text-xs">
          © 2026 ALAGHA ÉLECTRICITÉ - Tous droits réservés.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
