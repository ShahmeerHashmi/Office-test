import React from 'react';
import { ShieldCheck, PiggyBank, Leaf, Zap } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <PiggyBank size={32} />,
      title: "Cost Savings",
      description: "Reduce your electricity bills significantly from day one with our high-efficiency solar systems."
    },
    {
      icon: <Leaf size={32} />,
      title: "Eco-Friendly",
      description: "Reduce your carbon footprint and contribute to a cleaner, greener planet for future generations."
    },
    {
      icon: <Zap size={32} />,
      title: "Energy Independence",
      description: "Generate your own power and protect yourself from rising utility rates and grid outages."
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Reliable Warranty",
      description: "Enjoy peace of mind with our comprehensive 25-year performance and workmanship warranty."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">Why Choose Ensolev</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">The Smart Choice for Solar</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 group border border-gray-100">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;