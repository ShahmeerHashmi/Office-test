import React from 'react';
import { Project } from '../types';

const ProjectsSection: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "Eco-Friendly Residence",
      category: "Residential",
      imageUrl: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Tech Park Solar Grid",
      category: "Commercial",
      imageUrl: "https://images.unsplash.com/photo-1566093097221-ac2335b09e70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "Green Villa Complex",
      category: "Residential",
      imageUrl: "https://images.unsplash.com/photo-1592833159057-65a2845730ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      title: "Industrial Roof Mount",
      category: "Industrial",
      imageUrl: "https://images.unsplash.com/photo-1625301840055-7c1b7198cfc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">Our Portfolio</span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">Recent Projects</h2>
          <p className="max-w-2xl mx-auto text-gray-600">See how we have helped hundreds of homeowners and businesses switch to cleaner, cheaper energy.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden rounded-xl cursor-pointer">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-primary text-xs font-bold uppercase tracking-wider mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{project.category}</span>
                <h3 className="text-white text-xl font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
           <button className="bg-transparent border-2 border-gray-800 text-gray-800 px-8 py-3 rounded-full font-bold hover:bg-gray-800 hover:text-white transition-all">
             View All Projects
           </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;