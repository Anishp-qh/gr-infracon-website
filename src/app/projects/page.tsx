import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectList from './ProjectList';
import { getProjects } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <>
      <Header />
      
      {/* Banner */}
      <section className="relative pt-36 pb-20 bg-cover bg-center border-b border-charcoal-border"
        style={{
          backgroundImage: "linear-gradient(rgba(11, 11, 11, 0.8), rgba(11, 11, 11, 0.98)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop')"
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-semibold block mb-3 font-sans">
            Corporate Portfolio
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            Flagship Engineering Works
          </h1>
          <p className="text-neutral-400 text-sm max-w-xl mx-auto leading-relaxed font-sans">
            Browse our list of completed and ongoing contracts, demonstrating our capacity to execute multi-crore layouts and high-rises.
          </p>
        </div>
      </section>

      {/* Interactive Catalog */}
      <section className="bg-matte-black py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ProjectList initialProjects={projects} />
        </div>
      </section>

      <Footer />
    </>
  );
}
