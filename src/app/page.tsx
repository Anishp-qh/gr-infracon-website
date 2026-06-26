import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getProjects, getMachinery, getManpower } from '@/lib/db';

export const dynamic = 'force-dynamic';
import { 
  Building2, 
  ShieldCheck, 
  Users, 
  Wrench, 
  MapPin, 
  ArrowRight, 
  Briefcase, 
  CheckCircle2,
  PhoneCall
} from 'lucide-react';

export default function Home() {
  const projects = getProjects().slice(0, 3); // Take first 3 for featured projects
  const machineryCategories = getMachinery();
  const totalMachineryCount = machineryCategories.reduce(
    (acc, cat) => acc + cat.items.reduce((sum, item) => sum + item.count, 0),
    0
  );
  const manpower = getManpower();
  const totalManpowerCount = manpower.reduce((acc, item) => acc + item.count, 0);

  return (
    <>
      <Header />
      
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-10000 scale-105"
          style={{
            backgroundImage: "linear-gradient(rgba(11, 11, 11, 0.4), rgba(11, 11, 11, 0.95)), url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1600&auto=format&fit=crop')",
          }}
        />
        
        {/* Golden light gradient accent */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neutral-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center z-10 pt-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold-500/20 bg-gold-500/5 text-gold-400 text-xs uppercase tracking-[0.2em] font-medium mb-6 animate-fade-in">
            <Building2 className="w-3.5 h-3.5" /> Over 10 Million Sq. Ft. Constructed
          </div>
          
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-5xl leading-[1.15] mb-8">
            Engineering <span className="text-gradient-gold">Tomorrow's</span> Landmarks
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-neutral-300 max-w-2xl font-sans font-light leading-relaxed mb-12">
            GR Infracon designs, engineers, and executes high-rise residential townships, commercial workspaces, and complex turnkey civil infrastructure with uncompromising safety and speed.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
            <Link
              href="/projects"
              className="w-full sm:w-auto px-8 py-4 text-sm uppercase tracking-widest font-semibold bg-gradient-to-r from-gold-500 to-gold-400 text-matte-black hover:from-gold-400 hover:to-gold-300 transition-all duration-300 rounded-sm shadow-lg shadow-gold-500/10 flex items-center justify-center gap-2 group"
            >
              Explore Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 text-sm uppercase tracking-widest font-semibold border border-neutral-600 hover:border-gold-500 text-white hover:text-gold-500 transition-all duration-300 rounded-sm bg-matte-black/40 backdrop-blur-sm flex items-center justify-center gap-2"
            >
              Request a Quote
            </Link>
          </div>
        </div>

        {/* Bottom indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-12 text-xs uppercase tracking-widest text-neutral-500 z-10">
          <span>01. Large Scale Capable</span>
          <span>02. Turnkey execution</span>
          <span>03. Safety-first</span>
        </div>
      </section>

      {/* 2. Key Stats Counter Section */}
      <section className="relative bg-matte-black py-16 border-y border-charcoal-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="flex flex-col items-center text-center">
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gold-500 mb-2">12+</span>
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-sans font-medium">Years Experience</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gold-500 mb-2">10M+</span>
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-sans font-medium">Sft Construction Area</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gold-500 mb-2">₹1,900+ Cr</span>
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-sans font-medium">Cumulative Projects Value</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gold-500 mb-2">7,000+</span>
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-sans font-medium">Residential Units</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Teaser (Credibility Intro) */}
      <section className="bg-graphite-gray py-24 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Visual Panel */}
            <div className="lg:col-span-5 relative">
              <div className="relative border border-charcoal-border bg-matte-black p-4 rounded-sm">
                <img 
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop" 
                  alt="GR Infracon Execution" 
                  className="w-full aspect-[4/5] object-cover filter grayscale opacity-80 rounded-xs"
                />
                <div className="absolute bottom-8 left-8 right-8 bg-matte-black/90 border border-gold-500/20 backdrop-blur-md p-6 rounded-xs">
                  <span className="text-xs uppercase tracking-widest text-gold-500 block mb-2 font-semibold font-sans">
                    Safety & Quality
                  </span>
                  <p className="text-xs text-neutral-300 leading-relaxed font-sans font-light">
                    "Successfully executed construction projects of over 10 Million sft within Telangana following strict global safety standards."
                  </p>
                </div>
              </div>
            </div>

            {/* Content Panel */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-semibold font-sans">
                Corporate Profile
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
                Proven Track Record of Large-Scale Execution
              </h2>
              <div className="w-16 h-[2px] bg-gold-500 mb-4" />
              <p className="text-neutral-300 leading-relaxed font-sans">
                GR Infracon is a premier engineering corporation specializing in executing complex, high-value, and time-bound construction contracts across private and government sectors. We conceive and build high-rise residential towers, educational institutions, layouts, and premium facilities with high-level coordination and mechanical speed.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg border border-charcoal-border bg-matte-black">
                    <ShieldCheck className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-1.5">Uncompromising Quality</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">Adhering to strict IS codes and international safety norm benchmarks.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg border border-charcoal-border bg-matte-black">
                    <Users className="w-5 h-5 text-gold-500" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-1.5">In-House Capabilities</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">1,500+ skilled personnel mobilized at peak times across execution sites.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="text-sm uppercase tracking-widest font-semibold text-gold-500 hover:text-white flex items-center gap-2 group transition-colors"
                >
                  Our Leadership & Values <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Featured Projects Showcase */}
      <section className="bg-matte-black py-24 border-t border-charcoal-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-semibold font-sans">
                Portfolio Highlight
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-2">
                Flagship Developments
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-sm uppercase tracking-widest font-semibold border border-charcoal-border hover:border-gold-500 px-6 py-3 text-neutral-300 hover:text-gold-500 transition-all duration-300 rounded-sm"
            >
              All Projects Directory
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="border border-charcoal-border bg-graphite-gray rounded-sm overflow-hidden flex flex-col hover:border-gold-500/40 transition-all duration-300 group"
              >
                {/* Image Wrapper */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img 
                    src={project.images?.[0] || 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=800&auto=format&fit=crop'} 
                    alt={project.title} 
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-matte-black/80 backdrop-blur-xs px-2.5 py-1 rounded-xs border border-charcoal-border text-[10px] uppercase tracking-wider text-gold-400">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] uppercase tracking-widest text-neutral-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gold-500 shrink-0" /> {project.location}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-neutral-500">
                      {project.type === 'completed' ? 'Completed' : 'Ongoing'}
                    </span>
                  </div>
                  
                  <h3 className="font-serif text-xl font-bold text-white mb-2 group-hover:text-gold-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed mb-6 flex-grow font-sans line-clamp-3">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 border-t border-charcoal-border/50 pt-4 mb-6 text-xs font-sans">
                    <div>
                      <span className="text-neutral-500 block mb-0.5">Scale</span>
                      <span className="text-white font-medium">{project.area}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block mb-0.5">Contract Value</span>
                      <span className="text-gold-500 font-semibold">{project.value}</span>
                    </div>
                  </div>

                  <Link 
                    href={`/projects/${project.id}`}
                    className="w-full text-center py-3 text-xs uppercase tracking-widest font-semibold border border-charcoal-border hover:border-gold-500 bg-matte-black/30 hover:bg-gold-500 hover:text-matte-black text-white transition-all duration-300"
                  >
                    View Project Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. In-house Capabilities: Plant, Machinery & Manpower */}
      <section className="bg-graphite-gray py-24 relative overflow-hidden border-t border-charcoal-border">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col items-center">
            <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-semibold font-sans">
              Mechanical Strength
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mt-2">
              Machinery Inventory & Workforce Capabilities
            </h2>
            <div className="w-16 h-[2px] bg-gold-500 mt-4 mb-6" />
            <p className="text-neutral-400 text-sm leading-relaxed">
              We own and operate advanced plant and machinery networks, giving us complete control over construction quality, raw material supply chain speeds, and vertical erection safety.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Machinery List */}
            <div className="border border-charcoal-border bg-matte-black p-8 rounded-sm">
              <div className="flex items-center gap-3 mb-6">
                <Wrench className="w-5 h-5 text-gold-500" />
                <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                  Major Plant & Machinery ({totalMachineryCount} Units)
                </h3>
              </div>
              <p className="text-xs text-neutral-400 mb-6 font-sans">
                Our heavy concrete and transport fleet allows us to run multiple concurrent shifts without dependent vendor delays.
              </p>
              
              <div className="flex flex-col gap-6">
                {machineryCategories.map((cat, idx) => (
                  <div key={idx} className="border-b border-charcoal-border/50 pb-4 last:border-b-0 last:pb-0">
                    <h4 className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-3">
                      {cat.category}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {cat.items.slice(0, 6).map((item, id) => (
                        <div key={id} className="flex justify-between items-center text-xs border-r border-charcoal-border/20 pr-4">
                          <span className="text-neutral-300 font-light truncate max-w-[180px]">{item.name}</span>
                          <span className="font-semibold text-white bg-charcoal-light px-2 py-0.5 rounded-sm">{item.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <Link
                href="/services#machinery"
                className="text-xs uppercase tracking-widest text-gold-500 hover:text-white mt-8 block text-center font-semibold border border-charcoal-border hover:border-gold-500 py-3 transition-colors"
              >
                View Full Machinery Inventory
              </Link>
            </div>

            {/* Manpower and Safety */}
            <div className="flex flex-col gap-8">
              
              {/* Workforce Card */}
              <div className="border border-charcoal-border bg-matte-black p-8 rounded-sm">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-5 h-5 text-gold-500" />
                  <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                    Workforce Command ({totalManpowerCount}+ Personnel)
                  </h3>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed mb-6 font-sans">
                  We deploy an extensive force of skilled direct labor and structural formwork engineers to maintain speed and craftsmanship.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {manpower.map((item, idx) => (
                    <div key={idx} className="bg-graphite-gray p-4 border border-charcoal-border rounded-sm">
                      <span className="text-gold-500 font-serif text-2xl font-bold block mb-1">{item.count}</span>
                      <span className="text-[10px] text-neutral-400 uppercase tracking-widest leading-tight block">{item.role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Safety/Engineering Standards */}
              <div className="border border-charcoal-border bg-matte-black p-8 rounded-sm flex-grow">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-gold-500" />
                  <h3 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                    Execution Certifications
                  </h3>
                </div>
                <ul className="flex flex-col gap-4 font-sans text-xs text-neutral-300">
                  <li className="flex gap-2.5 items-start">
                    <div className="w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0 mt-1.5" />
                    <span><strong>Green Building Standards:</strong> Active executor of IGBC certified projects (e.g. Vasavi Urban, Vasavi Crown East).</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <div className="w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0 mt-1.5" />
                    <span><strong>Timely Logistics:</strong> Continuous batching plant control on-site to resolve RMC queue dependencies.</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <div className="w-1.5 h-1.5 bg-gold-500 rounded-full shrink-0 mt-1.5" />
                    <span><strong>Multi-Basement Rigidity:</strong> Specialized engineering teams executing up to 4B deep structure excavations.</span>
                  </li>
                </ul>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 6. Corporate CTA Section */}
      <section className="bg-matte-black py-24 relative overflow-hidden border-t border-charcoal-border">
        <div className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: "radial-gradient(#D4AF37 1px, transparent 1px)",
            backgroundSize: "24px 24px"
          }}
        />
        <div className="max-w-5xl mx-auto px-6 lg:px-8 relative text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Ready to Award Your Next Major Project?
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-sm leading-relaxed mb-10 font-sans font-light">
            Connect with our engineering estimation and procurement departments to submit layouts, request concrete casting estimates, or schedule structural consulting.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 text-xs uppercase tracking-widest font-semibold bg-gold-500 text-matte-black hover:bg-gold-400 transition-all duration-300 rounded-sm flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4" /> Request a Tender Quote
            </Link>
            <a
              href="mailto:brahmaji@grinfra.co.in"
              className="w-full sm:w-auto px-8 py-4 text-xs uppercase tracking-widest font-semibold border border-charcoal-border hover:border-gold-500 text-white hover:text-gold-500 transition-colors duration-300 bg-graphite-gray rounded-sm flex items-center justify-center gap-2"
            >
              Email Estimates Desk
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
