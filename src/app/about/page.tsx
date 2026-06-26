import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getTeam } from '@/lib/db';

export const dynamic = 'force-dynamic';

import { 
  ShieldAlert, 
  Target, 
  Eye, 
  Heart,
  Landmark,
  User,
  GitFork,
  CheckCircle,
  Users
} from 'lucide-react';

export default function About() {
  const team = getTeam();

  const coreValues = [
    {
      title: "Reliable Quality Standards",
      desc: "Delivering structural engineering that complies with IS codes and undergoes strict third-party QA/QC checks.",
      icon: CheckCircle
    },
    {
      title: "Scale Capabilities",
      desc: "Mobilizing extensive manpower and heavy concrete mixing assets to handle projects upwards of 5 Million Sq Ft.",
      icon: Landmark
    },
    {
      title: "Safety First (HSE)",
      desc: "Maintaining zero-accident sites through strict protocols, safety supervisors, and protective gear regulations.",
      icon: ShieldAlert
    },
    {
      title: "Trustworthy Alliances",
      desc: "Nurturing client relations with premium transparency, timely updates, and robust contract fidelity.",
      icon: Users
    }
  ];

  return (
    <>
      <Header />
      
      {/* Hero Banner */}
      <section className="relative pt-36 pb-20 bg-cover bg-center border-b border-charcoal-border"
        style={{
          backgroundImage: "linear-gradient(rgba(11, 11, 11, 0.8), rgba(11, 11, 11, 0.98)), url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop')"
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-semibold block mb-3 font-sans">
            Company History & Leadership
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            The Foundation of Our Excellence
          </h1>
          <p className="text-neutral-400 text-sm max-w-xl mx-auto leading-relaxed font-sans">
            GR Infracon has built over 10 Million Sq. Ft. of structures in Telangana and Andhra Pradesh over 12+ years of engineering dedication.
          </p>
        </div>
      </section>

      {/* Corporate Overview & Stats */}
      <section className="bg-matte-black py-20 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block font-sans">
                Corporate Legacy
              </span>
              <h2 className="font-serif text-3xl font-bold text-white mb-6">
                Over 12 Years of Engineering Mastery
              </h2>
              <div className="w-16 h-[2.5px] bg-gold-500 mb-6" />
              <p className="text-neutral-300 leading-relaxed text-sm mb-6 font-sans">
                Conceived and executed highrise residential towers, commercial offices, educational institutions, villas, high-end club houses, and layout developments in Andhra Pradesh and Telangana states.
              </p>
              <p className="text-neutral-400 leading-relaxed text-sm font-sans">
                We handle large-scale projects with timely completion by following strict quality standards and safety norms. Our ability to set up dedicated on-site logistics allows us to eliminate delays commonly associated with third-party supply chains.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-graphite-gray border border-charcoal-border p-6 rounded-sm">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gold-500/10 mb-4 border border-gold-500/25">
                  <Target className="w-5 h-5 text-gold-500" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white mb-2">Our Mission</h3>
                <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                  To execute construction projects of immense scale without compromising safety, quality, or speed, delivering turnkey assets of lifetime value.
                </p>
              </div>
              
              <div className="bg-graphite-gray border border-charcoal-border p-6 rounded-sm">
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gold-500/10 mb-4 border border-gold-500/25">
                  <Eye className="w-5 h-5 text-gold-500" />
                </div>
                <h3 className="font-serif text-lg font-bold text-white mb-2">Our Vision</h3>
                <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                  To be recognized as the most reliable, engineering-focused tier-1 contractor in Southern India, shaping skylines with structural perfection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-graphite-gray py-20 border-y border-charcoal-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block font-sans">
              Our Core Principles
            </span>
            <h2 className="font-serif text-3xl font-bold text-white">
              The Values That Drive Us
            </h2>
            <div className="w-12 h-[2px] bg-gold-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div key={idx} className="border border-charcoal-border bg-matte-black p-6 rounded-sm flex flex-col items-center text-center">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-charcoal-light mb-5">
                    <Icon className="w-6 h-6 text-gold-500" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-white mb-2">
                    {val.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Executive Leadership */}
      <section className="bg-matte-black py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block font-sans">
              Governance & Team
            </span>
            <h2 className="font-serif text-3xl font-bold text-white">
              Executive Management Board
            </h2>
            <div className="w-12 h-[2px] bg-gold-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="bg-graphite-gray border border-charcoal-border p-6 rounded-sm flex flex-col justify-between hover:border-gold-500/25 transition-all">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-lg bg-matte-black border border-charcoal-border flex items-center justify-center shrink-0">
                    <User className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white">{member.name}</h3>
                    <p className="text-xs text-gold-400 tracking-wider font-sans uppercase font-medium mt-1">{member.role}</p>
                  </div>
                </div>
                
                <div className="border-t border-charcoal-border/50 pt-4 mt-6 text-xs text-neutral-400 font-sans flex flex-col gap-2">
                  <span className="flex items-center justify-between">
                    <span>Email:</span>
                    <a href={`mailto:${member.email}`} className="text-white hover:text-gold-400 transition-colors font-medium break-all text-right">{member.email}</a>
                  </span>
                  <span className="flex items-center justify-between">
                    <span>Contact:</span>
                    <span className="text-white font-medium">{member.phone}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organization Chart */}
      <section className="bg-graphite-gray py-20 border-t border-charcoal-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block font-sans">
              Operational Hierarchy
            </span>
            <h2 className="font-serif text-3xl font-bold text-white">
              Corporate Organization Matrix
            </h2>
            <div className="w-12 h-[2px] bg-gold-500 mx-auto mt-4" />
            <p className="text-neutral-400 text-xs mt-4">
              Operational flow of technical personnel driving our construction timelines.
            </p>
          </div>

          <div className="bg-matte-black p-8 border border-charcoal-border rounded-sm overflow-x-auto">
            <div className="min-w-[760px] flex flex-col items-center">
              
              {/* GM Level */}
              <div className="flex justify-center mb-8">
                <div className="bg-gold-500/10 border-2 border-gold-500 px-8 py-3 rounded-md text-center shadow-lg shadow-gold-500/5">
                  <span className="text-xs uppercase tracking-widest text-gold-400 font-bold block mb-1">Top Command</span>
                  <span className="font-serif text-sm font-bold text-white">General Manager (GM)</span>
                </div>
              </div>

              {/* Connecting line */}
              <div className="w-[1.5px] h-8 bg-charcoal-light mb-4" />

              {/* DGM Level */}
              <div className="flex justify-center mb-8">
                <div className="bg-graphite-gray border border-gold-500/30 px-6 py-2.5 rounded-md text-center">
                  <span className="text-[10px] uppercase tracking-widest text-gold-500 block mb-0.5">Middle Management</span>
                  <span className="font-serif text-xs font-bold text-white">Deputy General Managers (DGM - 2 Nos)</span>
                </div>
              </div>

              {/* Connector lines to columns */}
              <div className="w-[85%] h-[1.5px] bg-charcoal-light mb-0" />
              <div className="w-[85%] flex justify-between">
                <div className="w-[1.5px] h-6 bg-charcoal-light" />
                <div className="w-[1.5px] h-6 bg-charcoal-light" />
                <div className="w-[1.5px] h-6 bg-charcoal-light" />
                <div className="w-[1.5px] h-6 bg-charcoal-light" />
                <div className="w-[1.5px] h-6 bg-charcoal-light" />
              </div>

              {/* Departments grid */}
              <div className="grid grid-cols-5 gap-4 w-full">
                
                {/* Health & Safety */}
                <div className="bg-graphite-gray border border-charcoal-border p-4 rounded-sm flex flex-col items-center text-center">
                  <span className="text-[10px] uppercase text-rose-400 font-semibold tracking-wider mb-2">HSE</span>
                  <ul className="text-[10px] text-neutral-300 font-sans flex flex-col gap-1.5">
                    <li>HSE Incharge (5 Nos)</li>
                    <li>Jr. Officers (16 Nos)</li>
                    <li>Safety Supervisors (20 Nos)</li>
                  </ul>
                </div>

                {/* Estimation & QS */}
                <div className="bg-graphite-gray border border-charcoal-border p-4 rounded-sm flex flex-col items-center text-center">
                  <span className="text-[10px] uppercase text-cyan-400 font-semibold tracking-wider mb-2">QS & Billing</span>
                  <ul className="text-[10px] text-neutral-300 font-sans flex flex-col gap-1.5">
                    <li>QS Managers (4 Nos)</li>
                    <li>Sr. Planning (4 Nos)</li>
                    <li>Sr. Billing (4 Nos)</li>
                    <li>Jr. Engineers (10 Nos)</li>
                  </ul>
                </div>

                {/* Project Execution */}
                <div className="bg-graphite-gray border border-gold-500/20 p-4 rounded-sm flex flex-col items-center text-center">
                  <span className="text-[10px] uppercase text-gold-400 font-semibold tracking-wider mb-2">Execution</span>
                  <ul className="text-[10px] text-neutral-300 font-sans flex flex-col gap-1.5">
                    <li>Project Managers (6 Nos)</li>
                    <li>Sr. Engineers (12 Nos)</li>
                    <li>Jr. Engineers (20 Nos)</li>
                    <li>Supervisors (10 Nos)</li>
                  </ul>
                </div>

                {/* QA & QC */}
                <div className="bg-graphite-gray border border-charcoal-border p-4 rounded-sm flex flex-col items-center text-center">
                  <span className="text-[10px] uppercase text-emerald-400 font-semibold tracking-wider mb-2">QA/QC</span>
                  <ul className="text-[10px] text-neutral-300 font-sans flex flex-col gap-1.5">
                    <li>QA Quality Managers (4 Nos)</li>
                    <li>QC Engineers (8 Nos)</li>
                    <li>RMC Engineers (4 Nos)</li>
                    <li>Quality Supervisors (10 Nos)</li>
                  </ul>
                </div>

                {/* P&M / Plant */}
                <div className="bg-graphite-gray border border-charcoal-border p-4 rounded-sm flex flex-col items-center text-center">
                  <span className="text-[10px] uppercase text-amber-400 font-semibold tracking-wider mb-2">Plant & Machinery</span>
                  <ul className="text-[10px] text-neutral-300 font-sans flex flex-col gap-1.5">
                    <li>Plant Incharge (3 Nos)</li>
                    <li>Mechanical Engs (5 Nos)</li>
                    <li>Mechanics (10 Nos)</li>
                    <li>Supervisors (20 Nos)</li>
                  </ul>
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
