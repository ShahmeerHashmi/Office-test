import React from 'react';
import { Sun, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2 group">
              <div className="bg-primary p-2 rounded-full text-white">
                <Sun size={24} fill="currentColor" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold leading-none">ENSOLEV</span>
                <span className="text-[10px] font-semibold text-primary tracking-[0.2em] uppercase">Solutions</span>
              </div>
            </a>
            <p className="text-gray-400 leading-relaxed">
              Leading the way in sustainable energy solutions. We are committed to a greener future through innovation and excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white"><Linkedin size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#about" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} /> About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} /> Our Services</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} /> Projects</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} /> Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2"><ArrowRight size={14} /> Privacy Policy</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Services</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Residential Solar</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Commercial Installation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Solar Maintenance</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Battery Storage</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">EV Charging</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6">Newsletter</h3>
            <p className="text-gray-400 mb-4">Subscribe to get the latest news and updates.</p>
            <form className="flex flex-col gap-3">
              <input type="email" placeholder="Your Email Address" className="bg-gray-800 border-none text-white px-4 py-3 rounded focus:ring-1 focus:ring-primary outline-none" />
              <button className="bg-primary hover:bg-emerald-600 text-white font-bold py-3 rounded transition-colors">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Ensolev Solutions. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;