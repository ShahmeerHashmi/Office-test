import React from 'react';

const StatsSection: React.FC = () => {
  const stats = [
    { value: "5,000+", label: "Projects Completed" },
    { value: "150MW", label: "Power Generated" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "12k", label: "Tons of CO2 Saved" },
  ];

  return (
    <section className="bg-secondary py-16 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/20">
          {stats.map((stat, index) => (
            <div key={index} className="px-4">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-gray-300 font-medium uppercase tracking-wide text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;