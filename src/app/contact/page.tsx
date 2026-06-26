import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from './ContactForm';
import { Mail, Phone, MapPin, Landmark, Clock, ArrowUpRight } from 'lucide-react';

export default function ContactPage() {
  return (
    <>
      <Header />
      
      {/* Banner */}
      <section className="relative pt-36 pb-20 bg-cover bg-center border-b border-charcoal-border"
        style={{
          backgroundImage: "linear-gradient(rgba(11, 11, 11, 0.8), rgba(11, 11, 11, 0.98)), url('https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1600&auto=format&fit=crop')"
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-semibold block mb-3 font-sans">
            Procurement & Business Inquiries
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            Partner With Us
          </h1>
          <p className="text-neutral-400 text-sm max-w-xl mx-auto leading-relaxed font-sans">
            Get in touch with our estimation, administration, or executive offices to submit project tenders and concrete scheduling.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="bg-matte-black py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Office Contacts */}
            <div className="lg:col-span-5 flex flex-col gap-10 font-sans">
              <div>
                <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold block mb-2">
                  Head Office Address
                </span>
                <h2 className="font-serif text-2xl font-bold text-white mb-6">
                  GR Infracon Headquarters
                </h2>
                
                <div className="flex gap-4 items-start text-sm text-neutral-300 mb-6 leading-relaxed">
                  <MapPin className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-medium block mb-1">Hyderabad Office</span>
                    GR Infracon Pvt. Ltd.,<br />
                    Plot No. 48, Bachupally Site Office Complex,<br />
                    Hyderabad, Telangana, Pin: 500090, India.
                  </div>
                </div>

                <div className="flex gap-4 items-start text-sm text-neutral-300 mb-6">
                  <Clock className="w-5 h-5 text-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-medium block mb-0.5">Operating Hours</span>
                    Monday &ndash; Saturday: 9:00 AM &ndash; 6:00 PM IST
                  </div>
                </div>
              </div>

              {/* Direct Desks */}
              <div className="border-t border-charcoal-border pt-10">
                <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold block mb-4">
                  Direct Contact Desks
                </span>
                
                <div className="flex flex-col gap-4 text-xs">
                  <div className="bg-graphite-gray p-4 border border-charcoal-border rounded-sm">
                    <span className="text-[10px] uppercase text-neutral-400 block mb-1">Managing Director Desk</span>
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <span className="text-white font-medium">Mr. Brahmaji Gadde</span>
                      <a href="mailto:brahmaji@grinfra.co.in" className="text-gold-500 hover:underline flex items-center gap-0.5">
                        brahmaji@grinfra.co.in <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="bg-graphite-gray p-4 border border-charcoal-border rounded-sm">
                    <span className="text-[10px] uppercase text-neutral-400 block mb-1">Estimations & Purchase Desk</span>
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <span className="text-white font-medium">Mr. Ramachandra Gadde (GM)</span>
                      <a href="mailto:ram@grinfra.co.in" className="text-gold-500 hover:underline flex items-center gap-0.5">
                        ram@grinfra.co.in <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                  
                  <div className="bg-graphite-gray p-4 border border-charcoal-border rounded-sm flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase text-neutral-400 block mb-0.5">General Line</span>
                      <a href="tel:+919441134567" className="text-white font-semibold hover:text-gold-500 transition-colors">
                        +91 94411 34567
                      </a>
                    </div>
                    <a
                      href="https://wa.me/919441134567"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-sm text-[10px] uppercase tracking-widest transition-colors flex items-center gap-1.5"
                    >
                      WhatsApp Connect
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      {/* Styled Interactive Dark Map Placeholder */}
      <section className="bg-graphite-gray border-t border-charcoal-border py-8 font-sans">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="relative h-96 w-full bg-matte-black border border-charcoal-border rounded-sm overflow-hidden flex flex-col items-center justify-center text-center p-8">
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: "radial-gradient(#D4AF37 0.75px, transparent 0.75px)",
                backgroundSize: "20px 20px"
              }}
            />
            <div className="relative z-10 max-w-sm flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-gold-500/30 bg-gold-500/10 text-gold-500 flex items-center justify-center mb-2 animate-pulse">
                <MapPin className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-bold text-white">Bachupally Site Office Map</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Plot No. 48, adjacent to Vasavi Urban site entrance, Pragathi Nagar Road, Bachupally, Hyderabad, India.
              </p>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-4 px-6 py-2.5 text-[10px] uppercase tracking-widest font-semibold border border-charcoal-border hover:border-gold-500 text-neutral-300 hover:text-gold-500 bg-matte-black/50 transition-all rounded-sm flex items-center gap-1.5"
              >
                Open Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
