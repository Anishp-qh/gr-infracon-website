import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getMachinery } from '@/lib/db';

export const dynamic = 'force-dynamic';

import { 
  Building2, 
  Layers, 
  Construction, 
  Network,
  Hammer,
  Truck,
  ShieldCheck,
  Compass
} from 'lucide-react';

export default function Services() {
  const machinery = getMachinery();

  const coreServices = [
    {
      title: "Residential High-Rise Construction",
      description: "Executing complex, tall high-rise residential frameworks (such as 23-floor typical flats or 33-floor structures) with modern shuttering systems, tower crane networks, and high-performance concrete mix cycles.",
      icon: Building2,
      capabilities: ["Deep double/triple basements", "Contiguous pile wall installation", "IGBC green building specifications"]
    },
    {
      title: "Shell and Core Structuring",
      description: "Delivering load-bearing reinforced concrete structures (RC) on tight schedules. We take over excavation, foundation raft pouring, columns, and floor deck castings to build robust structural shells.",
      icon: Layers,
      capabilities: ["Automated formwork systems", "Heavy steel reinforcement grids", "Precision casting tolerance controls"]
    },
    {
      title: "Turnkey General Contracting",
      description: "Comprehensive end-to-end execution of large-scale construction scopes. From site mobilization and excavation to structural casting, utilities routing, and final interior finish checks.",
      icon: Construction,
      capabilities: ["Detailed scheduling & procurement", "HSE compliance auditing", "Sub-contractor coordination"]
    },
    {
      title: "Civil Infrastructure & Utilities",
      description: "Construction of site layout developments, retaining structures, massive concrete retention sumps, drainage grids, and internal communication layouts for townships.",
      icon: Network,
      capabilities: ["Complex site leveling", "Heavy roadbed compaction", "Rainwater drainage engineering"]
    }
  ];

  return (
    <>
      <Header />
      
      {/* Page Header */}
      <section className="relative pt-36 pb-20 bg-cover bg-center border-b border-charcoal-border"
        style={{
          backgroundImage: "linear-gradient(rgba(11, 11, 11, 0.8), rgba(11, 11, 11, 0.98)), url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop')"
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-semibold block mb-3 font-sans">
            Our Engineering Capabilities
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            Structural & General Contracting
          </h1>
          <p className="text-neutral-400 text-sm max-w-xl mx-auto leading-relaxed font-sans">
            We operate in specialized construction disciplines, bringing heavy mechanical strength and engineering intelligence to every contract.
          </p>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="bg-matte-black py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block font-sans">
              Disciplines
            </span>
            <h2 className="font-serif text-3xl font-bold text-white">
              Core Engineering Capabilities
            </h2>
            <div className="w-12 h-[2px] bg-gold-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {coreServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="border border-charcoal-border bg-graphite-gray p-8 rounded-sm hover:border-gold-500/25 transition-all">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-matte-black border border-charcoal-border mb-6">
                    <Icon className="w-6 h-6 text-gold-500" />
                  </div>
                  
                  <h3 className="font-serif text-xl font-bold text-white mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-xs text-neutral-300 leading-relaxed mb-6 font-sans">
                    {service.description}
                  </p>

                  <div className="border-t border-charcoal-border/50 pt-6">
                    <h4 className="text-[10px] uppercase tracking-widest text-gold-400 font-semibold mb-3">
                      Specialized Execution Scopes
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] text-neutral-400 font-sans">
                      {service.capabilities.map((cap, id) => (
                        <li key={id} className="flex gap-2 items-center">
                          <ShieldCheck className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Machinery Catalog Section */}
      <section id="machinery" className="bg-graphite-gray py-24 border-t border-b border-charcoal-border relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block font-sans">
              Mechanical Fleet
            </span>
            <h2 className="font-serif text-3xl font-bold text-white">
              Machinery & Asset Inventory
            </h2>
            <div className="w-12 h-[2px] bg-gold-500 mx-auto mt-4" />
            <p className="text-neutral-400 text-xs mt-4">
              We own all critical equipment, guaranteeing continuous slab casting operations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {machinery.map((cat, idx) => (
              <div key={idx} className="border border-charcoal-border bg-matte-black p-6 rounded-sm">
                <div className="flex items-center gap-3 border-b border-charcoal-border pb-4 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-charcoal-light flex items-center justify-center">
                    <Truck className="w-4.5 h-4.5 text-gold-500" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-white uppercase tracking-wide">
                    {cat.category}
                  </h3>
                </div>
                
                <div className="flex flex-col gap-3">
                  {cat.items.map((item, id) => (
                    <div key={id} className="flex justify-between items-center text-xs font-sans border-b border-charcoal-border/30 pb-2 last:border-b-0 last:pb-0">
                      <span className="text-neutral-300 font-light pr-2">{item.name}</span>
                      <span className="font-semibold text-gold-500 bg-graphite-gray px-2 py-0.5 rounded-sm border border-charcoal-border">
                        {item.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Execution Standards */}
      <section className="bg-matte-black py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 relative">
              <div className="relative border border-charcoal-border bg-graphite-gray p-4 rounded-sm">
                <img 
                  src="https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?q=80&w=800&auto=format&fit=crop" 
                  alt="Quality checks" 
                  className="w-full aspect-[4/3] object-cover filter grayscale rounded-xs"
                />
              </div>
            </div>
            
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold font-sans">
                Rigorous Auditing
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Quality Assurance & HSE Compliance
              </h2>
              <div className="w-12 h-[2px] bg-gold-500" />
              <p className="text-neutral-300 leading-relaxed text-sm font-sans">
                Our operations team includes 4 QA/QC Quality Managers, 8 QC Engineers, 4 RMC Engineers, and 10 Quality Supervisors dedicated to checking steel alignments and concrete compression strength daily.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4 font-sans text-xs">
                <div className="flex gap-3">
                  <Compass className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-1">Raw Material Testing</h4>
                    <p className="text-neutral-400">Regular crushing strength checks, reinforcement pull tests, and concrete slump analysis.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Hammer className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-1">Continuous Monitoring</h4>
                    <p className="text-neutral-400">Active monitoring of floor slab alignment, shuttering tightness, and vertical level checks.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
