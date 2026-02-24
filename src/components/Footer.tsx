import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-white font-serif text-2xl mb-6">Shirdi Sai Seva Asthaan</h3>
          <p className="text-sm leading-relaxed mb-8">
            A sanctuary of peace and devotion dedicated to the teachings of Shirdi Sai Baba. 
            Join our community in the path of Shraddha (Faith) and Saburi (Patience).
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-temple-gold transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-temple-gold transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-temple-gold transition-colors"><Youtube size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Daily Schedule</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Upcoming Events</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Donations</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Volunteer</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Gallery</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-xs">Temple Hours</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex justify-between">
              <span>Monday - Friday</span>
              <span className="text-white">7:00 AM - 8:30 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Thursday</span>
              <span className="text-white">7:00 AM - 9:30 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sat - Sun</span>
              <span className="text-white">8:00 AM - 9:00 PM</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-xs">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={18} className="text-temple-gold shrink-0" />
              <span>23 Laurel Ave, West Orange, NJ 07052</span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="text-temple-gold shrink-0" />
              <span>(973) 555-0123</span>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="text-temple-gold shrink-0" />
              <span>info@saisevaasthaan.org</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center text-xs tracking-widest uppercase">
        <p>&copy; {new Date().getFullYear()} Shirdi Sai Seva Asthaan. All Rights Reserved.</p>
      </div>
    </footer>
  );
};
