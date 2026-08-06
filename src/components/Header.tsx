import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const tabs = [
    { name: 'HOME', path: '/' },
    { name: 'OFFRE DU MOIS !', path: '/offer', special: true },
    { name: 'NOS SERVICES', path: '/service' },
    { name: 'NOS PROJETS', path: '/project' },
    { name: 'CONTACT', path: '/contact' },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="fixed top-0 left-0 w-full bg-black border-b border-gold z-50 h-20 md:h-24 flex items-center px-4 md:px-12">
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center h-full">
          <img
            src="/images/home/logo-alagha-electricite-entreprise-electrique-france.png"
            alt="Logo d'Alagha Électricité, entreprise d'électricité générale en France, spécialisée en installation, dépannage et mise en conformité."
            className="h-18 md:h-20 w-auto max-h-full object-contain transition-transform hover:scale-105"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-2">
          {tabs.map((tab) => (
            tab.special ? (
              <Link
                key={tab.name}
                to={tab.path}
                className={`px-4 py-2 text-sm font-bold transition-all duration-300 ml-1.5 rounded-[4px] border border-gold
                  ${isActive(tab.path) ? 'bg-gold text-black' : 'text-gold hover:bg-gold hover:text-black'}`}
              >
                {tab.name}
              </Link>
            ) : (
              <Link
                key={tab.name}
                to={tab.path}
                className={`px-4 py-2 text-sm font-bold transition-all duration-300 rounded-[4px]
                  ${isActive(tab.path) ? 'bg-gold text-black' : 'text-white hover:bg-gold hover:text-black'}`}
              >
                {tab.name}
              </Link>
            )
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-gold"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-20 left-0 w-full bg-black border-b border-gold/30 flex flex-col md:hidden z-50"
          >
            {tabs.map((tab) => (
              <Link
                key={tab.name}
                to={tab.path}
                onClick={() => setMenuOpen(false)}
                className={`px-6 py-4 text-sm font-bold border-b border-gold/10 transition-all duration-200
                  ${tab.special ? 'text-gold' : 'text-white'}
                  ${isActive(tab.path) ? 'bg-gold text-black' : 'hover:bg-gold/10'}`}
              >
                {tab.name}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
