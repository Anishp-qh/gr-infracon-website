'use client';

import { useActionState } from 'react';
import { submitInquiryAction } from '@/lib/actions';
import { Send, CheckCircle } from 'lucide-react';

const initialState = {
  success: false,
  message: '',
  error: '',
};

export default function ContactForm() {
  // Bind useActionState with the server action
  const [state, formAction, isPending] = useActionState(submitInquiryAction, initialState);

  return (
    <div className="bg-graphite-gray border border-charcoal-border p-8 rounded-sm shadow-xl font-sans">
      {state?.success ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 bg-gold-500/10 border border-gold-500/30 text-gold-500 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-white mb-3">Inquiry Registered</h3>
          <p className="text-neutral-400 text-sm max-w-sm leading-relaxed mb-6">
            {state.message || 'Thank you! Your submission was recorded successfully. Our estimation desk will contact you soon.'}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 text-xs uppercase tracking-widest font-semibold border border-charcoal-border hover:border-gold-500 text-white hover:text-gold-500 transition-all duration-300 rounded-sm"
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form action={formAction} className="flex flex-col gap-6">
          <h3 className="font-serif text-2xl font-bold text-white mb-2">Request construction quote</h3>
          
          {state?.error && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-sm">
              {state.error}
            </div>
          )}

          {/* Bot protection field - hidden honeypot */}
          <input
            type="text"
            name="website_url"
            tabIndex={-1}
            autoComplete="off"
            style={{ display: 'none' }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="Mr. / Ms."
                className="w-full bg-matte-black border border-charcoal-border focus:border-gold-500 px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors rounded-sm"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                placeholder="+91"
                className="w-full bg-matte-black border border-charcoal-border focus:border-gold-500 px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors rounded-sm"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="e.g. partner@firm.com"
              className="w-full bg-matte-black border border-charcoal-border focus:border-gold-500 px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors rounded-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                Contract Category
              </label>
              <select
                id="subject"
                name="subject"
                className="w-full bg-matte-black border border-charcoal-border focus:border-gold-500 px-4 py-3 text-xs text-white focus:outline-none transition-colors rounded-sm appearance-none cursor-pointer"
              >
                <option value="Residential High-Rise">Residential High-Rise</option>
                <option value="Commercial Erection">Commercial Erection</option>
                <option value="Shell and Core Package">Shell and Core Package</option>
                <option value="Turnkey General Contract">Turnkey General Contract</option>
                <option value="Other Consulting">Other Consulting</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="project" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
                Referenced Layout
              </label>
              <select
                id="project"
                name="project"
                className="w-full bg-matte-black border border-charcoal-border focus:border-gold-500 px-4 py-3 text-xs text-white focus:outline-none transition-colors rounded-sm appearance-none cursor-pointer"
              >
                <option value="General Inquiry">General / New project</option>
                <option value="Vasavi Urban">Vasavi Urban (Bachupally)</option>
                <option value="Vajra West City">Vajra West City (Kollur)</option>
                <option value="World of Gardens">World of Gardens (Bengaluru)</option>
                <option value="Myhome Ankura">Myhome Ankura (Tellapur)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-neutral-400 font-semibold">
              Project Brief / Specifications *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Please describe structural parameters, estimated area (sft), budget ranges, and location..."
              className="w-full bg-matte-black border border-charcoal-border focus:border-gold-500 px-4 py-3 text-xs text-white placeholder-neutral-600 focus:outline-none transition-colors rounded-sm resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="mt-4 px-8 py-4 text-xs uppercase tracking-widest font-semibold bg-gradient-to-r from-gold-500 to-gold-400 text-matte-black hover:from-gold-400 hover:to-gold-300 transition-all duration-300 rounded-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? 'Validating details...' : (
              <>
                Submit Tender Scope <Send className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
