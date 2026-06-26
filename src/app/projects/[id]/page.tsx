import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getProjects, getProjectById } from '@/lib/db';

import { 
  MapPin, 
  ArrowLeft, 
  Layers, 
  CheckCircle,
  Building,
  TrendingUp,
  HardHat,
  Anchor,
  Compass
} from 'lucide-react';

interface ProjectPageProps {
  params: Promise<{
    id: string;
  }>;
}

export const dynamic = 'force-dynamic';

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const resolvedParams = await params;
  const project = getProjectById(resolvedParams.id);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Header />
      
      {/* Hero Header Banner */}
      <section className="relative pt-40 pb-24 bg-cover bg-center border-b border-charcoal-border"
        style={{
          backgroundImage: `linear-gradient(rgba(11, 11, 11, 0.75), rgba(11, 11, 11, 0.98)), url('${project.images?.[0] || 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop'}')`
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400 hover:text-gold-500 transition-colors mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Projects Directory
          </Link>
          
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-semibold font-sans">
                {project.category} &bull; {project.contractType}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                {project.title}
              </h1>
              <p className="text-neutral-400 text-sm flex items-center gap-1.5 font-sans">
                <MapPin className="w-4 h-4 text-gold-500 shrink-0" /> {project.location}
              </p>
            </div>
            
            <div className="flex items-center gap-4 bg-graphite-gray p-4 border border-charcoal-border rounded-sm max-w-xs">
              <div className="w-1.5 h-10 bg-gold-500" />
              <div>
                <span className="text-[10px] uppercase text-neutral-500 block">Status</span>
                <span className="text-sm font-semibold uppercase tracking-wider text-white font-sans">
                  {project.type === 'completed' ? 'Completed' : 'Under Execution'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details and Spec Sheet */}
      <section className="bg-matte-black py-20 font-sans">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Column - Specs & Details */}
            <div className="lg:col-span-8 flex flex-col gap-10">
              {/* Project Description */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-white mb-4">Project Overview</h2>
                <div className="w-12 h-[2px] bg-gold-500 mb-6" />
                <p className="text-neutral-300 leading-relaxed text-sm">
                  {project.description}
                </p>
              </div>

              {/* Challenges & Solutions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-charcoal-border pt-10">
                <div className="bg-graphite-gray border border-charcoal-border p-6 rounded-sm">
                  <div className="flex items-center gap-2 text-rose-400 font-semibold mb-4 text-sm uppercase tracking-wider">
                    <HardHat className="w-4.5 h-4.5" /> Erection Challenges
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {project.challenges}
                  </p>
                </div>
                
                <div className="bg-graphite-gray border border-gold-500/20 p-6 rounded-sm">
                  <div className="flex items-center gap-2 text-gold-400 font-semibold mb-4 text-sm uppercase tracking-wider">
                    <Compass className="w-4.5 h-4.5" /> Engineering Solutions
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {project.solutions}
                  </p>
                </div>
              </div>

              {/* Image Grid */}
              <div className="border-t border-charcoal-border pt-10">
                <h2 className="font-serif text-2xl font-bold text-white mb-6">Execution Gallery</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.images && project.images.length > 0 ? (
                    project.images.map((img, idx) => (
                      <div key={idx} className="relative aspect-[4/3] rounded-sm overflow-hidden border border-charcoal-border bg-graphite-gray group">
                        <img 
                          src={img} 
                          alt={`${project.title} updates`} 
                          className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                        />
                      </div>
                    ))
                  ) : (
                    <p className="text-neutral-500 text-xs italic sm:col-span-2 py-4">No gallery images uploaded for this project yet.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column - Engineering Spec Sheet */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="bg-graphite-gray border border-charcoal-border p-6 rounded-sm">
                <h3 className="font-serif text-lg font-bold text-white border-b border-charcoal-border pb-4 mb-6 uppercase tracking-wide flex items-center gap-2">
                  <Layers className="w-4.5 h-4.5 text-gold-500" /> Engineering Specs
                </h3>
                
                <div className="flex flex-col gap-4 text-xs font-sans">
                  <div className="flex justify-between border-b border-charcoal-border/30 pb-3">
                    <span className="text-neutral-400">Total Built-Up Area:</span>
                    <span className="text-white font-medium text-right">{project.area}</span>
                  </div>
                  <div className="flex justify-between border-b border-charcoal-border/30 pb-3">
                    <span className="text-neutral-400">Contract Value:</span>
                    <span className="text-gold-500 font-semibold text-right">{project.value}</span>
                  </div>
                  <div className="flex justify-between border-b border-charcoal-border/30 pb-3">
                    <span className="text-neutral-400">Residential Units:</span>
                    <span className="text-white font-medium text-right">{project.units}</span>
                  </div>
                  <div className="flex justify-between border-b border-charcoal-border/30 pb-3">
                    <span className="text-neutral-400">Contract Model:</span>
                    <span className="text-white font-medium text-right">{project.contractType}</span>
                  </div>
                  <div className="flex justify-between border-b border-charcoal-border/30 pb-3">
                    <span className="text-neutral-400">Timeline / Start:</span>
                    <span className="text-white font-medium text-right">{project.startDate}</span>
                  </div>
                  <div className="flex justify-between border-b border-charcoal-border/30 pb-3">
                    <span className="text-neutral-400">Estimated Target:</span>
                    <span className="text-white font-medium text-right">{project.completionDate}</span>
                  </div>
                  {project.towers && (
                    <div className="flex flex-col gap-1 border-b border-charcoal-border/30 pb-3">
                      <span className="text-neutral-400">Structure / Configuration:</span>
                      <span className="text-white font-medium text-right mt-0.5">{project.towers}</span>
                    </div>
                  )}
                  {project.concreteVolume && project.concreteVolume !== 'N/A' && (
                    <div className="flex flex-col gap-1 border-b border-charcoal-border/30 pb-3">
                      <span className="text-neutral-400">Concrete Volume:</span>
                      <span className="text-white font-medium text-right mt-0.5">{project.concreteVolume}</span>
                    </div>
                  )}
                  {project.steelQty && project.steelQty !== 'N/A' && (
                    <div className="flex flex-col gap-1 border-b border-charcoal-border/30 pb-3">
                      <span className="text-neutral-400">Steel Quantity:</span>
                      <span className="text-white font-medium text-right mt-0.5">{project.steelQty}</span>
                    </div>
                  )}
                  
                  {project.type !== 'completed' && (
                    <div className="mt-4 pt-4 border-t border-charcoal-border/50">
                      <div className="flex justify-between mb-2">
                        <span className="text-neutral-400 uppercase tracking-widest text-[9px]">Execution progress</span>
                        <span className="text-gold-500 font-semibold">{project.progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-matte-black rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-gold-600 to-gold-400 rounded-full" 
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Call to action */}
              <div className="border border-charcoal-border bg-matte-black/40 p-6 rounded-sm mt-6 text-center">
                <span className="text-[10px] uppercase tracking-widest text-neutral-500 block mb-2">Inquiries</span>
                <h4 className="font-serif text-sm font-bold text-white mb-4">Request Project Audit Log</h4>
                <Link
                  href="/contact"
                  className="w-full py-2.5 block text-center text-xs uppercase tracking-widest font-semibold border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-matte-black transition-colors rounded-sm"
                >
                  Consult Estimation Desk
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
