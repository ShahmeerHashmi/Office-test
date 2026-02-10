import React from 'react';
import { Award, Users, Globe } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Grid */}
          <div className="w-full lg:w-1/2 relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1548600916-dc8492f6d5da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Solar Installation" 
                className="rounded-2xl shadow-lg w-full h-64 object-cover transform translate-y-8"
              />
              <img 
                src="https://images.unsplash.com/photo-1626388481432-d8869894e63b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Engineers working" 
                className="rounded-2xl shadow-lg w-full h-64 object-cover"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-full shadow-xl text-center border-4 border-emerald-50 w-40 h-40 flex flex-col items-center justify-center z-10">
              <span className="text-4xl font-bold text-primary block">15+</span>
              <span className="text-gray-600 text-xs font-bold uppercase mt-1">Years of<br/>Experience</span>
            </div>
          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">About Ensolev Solutions</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">Pioneering the Transition to Renewable Energy</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              At Ensolev, we believe that clean energy should be accessible to everyone. Since our inception, we have been dedicated to providing top-tier solar solutions that not only save money but also save our planet. Our team of certified engineers works tirelessly to deliver custom solar systems that stand the test of time.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-50 rounded-lg text-primary">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">Award Winning Service</h4>
                  <p className="text-gray-600 mt-1">Recognized for excellence in installation and customer support.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-50 rounded-lg text-primary">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">Expert Team</h4>
                  <p className="text-gray-600 mt-1">Fully licensed, bonded, and insured professionals handling your project.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-50 rounded-lg text-primary">
                  <Globe size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-900">Global Standards</h4>
                  <p className="text-gray-600 mt-1">Adhering to international safety and quality protocols.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-10">
              <a href="#about" className="text-primary font-bold border-b-2 border-primary hover:text-emerald-700 hover:border-emerald-700 transition-all pb-1">
                Read our full story
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;