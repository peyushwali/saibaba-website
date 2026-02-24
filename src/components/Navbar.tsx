import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Heart } from 'lucide-react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#' },
    { name: 'Schedule', href: '#' },
    { name: 'Events', href: '#' },
    { name: 'Seva', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-6 md:px-12 py-4 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-temple-gold rounded-full flex items-center justify-center text-white">
            <Heart size={20} fill="currentColor" />
          </div>
          <span className={`font-serif text-xl tracking-tight transition-colors ${
            isScrolled ? 'text-stone-900' : 'text-white'
          }`}>
            Shirdi Sai Seva Asthaan
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors hover:text-temple-gold ${
                isScrolled ? 'text-stone-600' : 'text-white/90'
              }`}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-temple-gold text-white px-6 py-2 rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-amber-600 transition-colors">
            Donate
          </button>
        </div>

        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} className={isScrolled ? 'text-stone-900' : 'text-white'} /> : <Menu size={24} className={isScrolled ? 'text-stone-900' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white shadow-xl p-8 md:hidden flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-stone-600 text-sm uppercase tracking-widest font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-temple-gold text-white py-3 rounded-full text-xs uppercase tracking-widest font-semibold">
            Donate Now
          </button>
        </motion.div>
      )}
    </nav>
  );
};
