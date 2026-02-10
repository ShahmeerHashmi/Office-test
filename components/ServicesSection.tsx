import React from 'react';
import { Home, Building2, Wrench, Battery, LineChart, SunDim } from 'lucide-react';
import { Service } from '../types';

const ServicesSection: React.FC = () => {
  const services: Service[] = [
    {
      title: "Residential Solar",
      description: "Custom solar panel installations tailored for homes to maximize savings and aesthetic appeal.",
      icon: Home,
    },
    {
      title: "Commercial Solutions",
      description: "Scalable solar energy systems for businesses to reduce operational costs and improve sustainability.",
      icon: Building2,
    },
    {
      title: "Maintenance & Repair",
      description: "Comprehensive maintenance packages to ensure your system operates at peak efficiency year-round.",
      icon: Wrench,
    },
    {
      title: "Battery Storage",
      description: "Advanced battery backup systems to store excess energy for night use or during power outages.",
      icon: Battery,
    },
    {
      title: "Energy Audits",
      description: "Detailed analysis of your energy consumption to identify efficiency improvements and savings.",
      icon: LineChart,
    },
    {
      title: "Off-Grid Systems",
      description: "Complete independent power solutions for remote locations without access to the main grid.",
      icon: SunDim,
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Our Services</span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-2">Comprehensive Solar Solutions</h2>
          </div>
          <a href="#contact" className="text-gray-600 font-semibold hover:text-primary flex items-center gap-2 group">
            View All Services <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 border border-gray-100 rounded-2xl hover:border-primary/50 hover:bg-emerald-50/30 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-125 duration-500">
                <service.icon size={120} />
              </div>
              
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300 shadow-sm">
                <service.icon size={28} />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed relative z-10">
                {service.description}
              </p>
              
              <a href="#" className="inline-flex items-center text-primary font-semibold text-sm uppercase tracking-wide group-hover:underline">
                Learn more
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;