'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { Project } from '@/lib/db';

interface ProjectListProps {
  initialProjects: Project[];
}

export default function ProjectList({ initialProjects }: ProjectListProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'ongoing' | 'completed'>('all');

  const filteredProjects = initialProjects.filter((project) => {
    if (activeFilter === 'all') return true;
    return project.type === activeFilter;
  });

  return (
    <div className="font-sans">
      {/* Filters */}
      <div className="flex justify-center gap-4 mb-16">
        {(['all', 'ongoing', 'completed'] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-2.5 text-xs uppercase tracking-widest font-semibold border transition-all duration-300 rounded-sm ${
              activeFilter === filter
                ? 'border-gold-500 bg-gold-500 text-matte-black shadow-lg shadow-gold-500/10'
                : 'border-charcoal-border bg-graphite-gray text-neutral-400 hover:text-white hover:border-neutral-600'
            }`}
          >
            {filter === 'all' ? 'All Projects' : filter === 'ongoing' ? 'Ongoing Works' : 'Completed Projects'}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="border border-charcoal-border bg-graphite-gray rounded-sm overflow-hidden flex flex-col hover:border-gold-500/40 transition-all duration-300 group"
          >
            {/* Image */}
            <div className="relative aspect-[16/10] overflow-hidden bg-matte-black">
              <img
                src={project.images?.[0] || 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop'}
                alt={project.title}
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute top-4 right-4 bg-matte-black/85 backdrop-blur-xs px-2.5 py-1 rounded-xs border border-charcoal-border text-[9px] uppercase tracking-wider text-gold-400 font-semibold">
                {project.category}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] uppercase tracking-widest text-neutral-400 flex items-center gap-1.5 font-light">
                  <MapPin className="w-3.5 h-3.5 text-gold-500 shrink-0" /> {project.location}
                </span>
                <span className={`text-[9px] uppercase tracking-widest font-semibold ${
                  project.type === 'completed' ? 'text-emerald-400' : 'text-gold-400'
                }`}>
                  {project.type === 'completed' ? 'Completed' : 'Ongoing'}
                </span>
              </div>

              <h3 className="font-serif text-xl font-bold text-white mb-2 group-hover:text-gold-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-6 flex-grow line-clamp-3">
                {project.description}
              </p>

              <div className="grid grid-cols-2 gap-4 border-t border-charcoal-border/50 pt-4 mb-6 text-xs">
                <div>
                  <span className="text-neutral-500 block mb-0.5 uppercase tracking-wider text-[9px]">Sft Area</span>
                  <span className="text-white font-medium">{project.area}</span>
                </div>
                <div>
                  <span className="text-neutral-500 block mb-0.5 uppercase tracking-wider text-[9px]">Contract Value</span>
                  <span className="text-gold-500 font-semibold">{project.value}</span>
                </div>
              </div>

              <Link
                href={`/projects/${project.id}`}
                className="w-full text-center py-3 text-xs uppercase tracking-widest font-semibold border border-charcoal-border hover:border-gold-500 bg-matte-black/30 hover:bg-gold-500 hover:text-matte-black text-white transition-all duration-300 flex items-center justify-center gap-1.5 group-link"
              >
                Project Metrics <ArrowUpRight className="w-3.5 h-3.5 group-link-hover:translate-x-0.5 group-link-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>
      
      {filteredProjects.length === 0 && (
        <div className="text-center py-20 border border-dashed border-charcoal-border text-neutral-500 rounded-sm">
          No projects found in this category.
        </div>
      )}
    </div>
  );
}
