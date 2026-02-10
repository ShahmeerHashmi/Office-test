import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-[85vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Solar Panels"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl text-white">
          <div className="flex items-center gap-2 mb-4 animate-fade-in-up">
             <span className="bg-primary/20 text-primary border border-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                #1 Solar Energy Provider
             </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Powering Your World With <span className="text-primary">Clean Energy</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
            Sustainable, reliable, and affordable solar solutions for residential and commercial properties. Join the green revolution today with Ensolev.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a
              href="#contact"
              className="group bg-primary hover:bg-emerald-600 text-white px-8 py-4 rounded-full font-bold transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
            >
              Start Saving Now
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center"
            >
              View Services
            </a>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 text-sm font-medium text-gray-300">
             <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-primary" />
                <span>25-Year Warranty</span>
             </div>
             <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-primary" />
                <span>Certified Experts</span>
             </div>
             <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-primary" />
                <span>$0 Down Options</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;