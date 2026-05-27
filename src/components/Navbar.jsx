import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Calendar } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  
  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'CONTACT', path: '/contact' },
    { name: 'MENU', path: '/menu' },
    { name: 'DELIVERY', path: '/delivery' },
  ];

  return (
    <nav className="fixed w-full z-50 transition-all duration-300">
      {/* Top Bar */}
      <div className="bg-[#d4af37] text-[#0a0a0a] py-2 px-12 flex justify-between items-center font-bold text-sm">
        <div className="flex items-center gap-2">
          <Phone size={16} />
          <span>70555-00015</span>
        </div>
        <button className="flex items-center gap-2 border-b-2 border-[#0a0a0a]">
          <Calendar size={16} />
          <span>BOOK A TABLE</span>
        </button>
      </div>

      {/* Main Nav */}
      <div className="bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5 py-4 px-12 flex justify-center">
        <div className="flex gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`text-sm font-semibold tracking-widest hover:text-[#d4af37] transition-colors ${
                location.pathname === link.path ? 'text-[#d4af37]' : 'text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
