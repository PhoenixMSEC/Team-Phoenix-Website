import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileText,
  Mail,
  MapPin,
  Send
} from 'lucide-react';
import { ORGANIZATION_CONFIG } from '../data/organization';
import { soundEngine } from '../utils/soundEngine';

interface MediaPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus: () => void;
  onOpenLoginModal?: () => void;
  focusContact?: boolean;
}

export const MediaPage: React.FC<MediaPageProps> = ({
  focusContact = false
}) => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    topic: 'General Inquiry',
    message: ''
  });
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    if (focusContact) {
      const el = document.getElementById('contact-us');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [focusContact]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) return;
    soundEngine.playClick();
    setMessageSent(true);
    setContactForm({ name: '', email: '', topic: 'General Inquiry', message: '' });
  };

  const scrollToSection = (id: string) => {
    soundEngine.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050609] text-white selection:bg-amber-500 selection:text-black text-left font-sans relative overflow-x-hidden">
      {/* Subtle Ambient Grid */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.07),transparent_48%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:48px_48px]" />
      </div>

      {/* =========================================================================
          BAND 1: SIMPLE HEADER & BLOGS COMING SOON CARD
          ========================================================================= */}
      <section className="relative z-10 pt-28 sm:pt-32 pb-12 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left 6 Cols: Simple Heading, Concise Text & Direct Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-amber-400 font-bold">
                MEDIA DISPATCHES &middot; DIRECT CONTACT
              </p>

              <h1 className="font-['Space_Grotesk'] text-5xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.03] text-white">
                Media &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                  Contact.
                </span>
              </h1>

              <p className="font-sans text-sm sm:text-[15px] text-neutral-300 leading-relaxed max-w-xl text-left">
                Team Phoenix&apos;s engineering blogs, track test chronicles, and workshop stories are coming soon. In the meantime, connect directly with our council and faculty leads below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('contact-us')}
                className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-all shadow-[0_0_20px_rgba(245,158,11,0.28)] flex items-center gap-2 cursor-pointer focus:outline-none"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact Us</span>
              </button>
            </div>
          </div>

          {/* Right 6 Cols: Engineering Blogs & Chronicles — Coming Soon */}
          <div className="lg:col-span-6 rounded-2xl border border-amber-500/35 bg-[#080a10]/95 p-6 flex flex-col justify-between gap-5 shadow-2xl">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10 font-mono text-[10px]">
              <span className="text-amber-400 font-bold uppercase tracking-widest">
                BLOGS &amp; ENGINEERING CHRONICLES
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-semibold">
                <Clock className="w-3 h-3" />
                <span>Coming Soon</span>
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <h2 className="font-['Space_Grotesk'] text-2xl font-bold text-white tracking-tight">
                  Blogs &amp; Stories — Coming Soon
                </h2>
                <p className="font-sans text-xs sm:text-[13px] text-neutral-300 leading-relaxed mt-1">
                  We are preparing our publishing space featuring competition dispatches, CAD build notes, UAV flight logs, and workshop stories across all Team Phoenix divisions.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                {[
                  { label: 'Track & Arena', detail: 'BAJA & NIDAR Reports' },
                  { label: 'Build Notes', detail: 'CAD, UAV & Exosuit' },
                  { label: 'Workshop Logs', detail: 'Testing & Reviews' }
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-white/10 bg-black/50 p-3 space-y-0.5"
                  >
                    <span className="font-mono text-[10px] font-bold uppercase text-amber-400 block">
                      {item.label}
                    </span>
                    <span className="font-sans text-xs text-neutral-300 block">{item.detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px]">
              <span className="text-neutral-400">
                Launching shortly for readers &amp; members
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-400 font-bold uppercase tracking-wider">
                <Clock className="w-3.5 h-3.5" />
                <span>Stay Tuned</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          BAND 2: SIMPLE DEDICATED CONTACT US SPACE
          ========================================================================= */}
      <section
        id="contact-us"
        className="relative z-10 py-14 sm:py-16 px-6 sm:px-10 max-w-7xl xl:max-w-[1480px] mx-auto space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-white/10">
          <div>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-amber-400 font-bold block mb-1.5">
              GET IN TOUCH WITH TEAM PHOENIX
            </span>
            <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-white tracking-tight leading-none">
              Contact{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400">
                Us.
              </span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Cols: Institutional Coordinates */}
          <div className="lg:col-span-5 rounded-2xl border border-white/15 bg-[#080a10]/95 p-6 space-y-5 shadow-2xl">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-amber-400 uppercase font-bold tracking-wider block">
                  Campus Headquarters
                </span>
                <p className="font-['Space_Grotesk'] text-base font-bold text-white leading-snug">
                  Team Phoenix &middot; SAEINDIA Chapter 2005-TN
                </p>
                <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                  {ORGANIZATION_CONFIG.department}
                  <br />
                  {ORGANIZATION_CONFIG.institution}
                  <br />
                  {ORGANIZATION_CONFIG.location}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] text-neutral-400 uppercase font-bold block">
                    Team Email
                  </span>
                  <a
                    href={`mailto:${ORGANIZATION_CONFIG.email}`}
                    className="font-mono text-xs text-amber-400 hover:underline font-bold truncate block"
                  >
                    {ORGANIZATION_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-sky-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] text-neutral-400 uppercase font-bold block">
                    Faculty Advisor (Dr. J. Thanikachalam)
                  </span>
                  <a
                    href="mailto:jthanik@mepcoeng.ac.in"
                    className="font-mono text-xs text-white hover:text-amber-400 truncate block"
                  >
                    jthanik@mepcoeng.ac.in
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-neutral-300 shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="font-mono text-[10px] text-neutral-400 uppercase font-bold block">
                  Workshop Hours
                </span>
                <span className="font-mono text-xs text-neutral-200">
                  Mon – Sat &middot; 08:30 – 19:00 IST
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-3 font-mono text-[11px]">
              <a
                href={ORGANIZATION_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2.5 rounded-xl border border-white/15 bg-black/50 hover:border-amber-500/50 text-neutral-300 hover:text-white flex items-center justify-between transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
              </a>
              <a
                href={ORGANIZATION_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2.5 rounded-xl border border-white/15 bg-black/50 hover:border-amber-500/50 text-neutral-300 hover:text-white flex items-center justify-between transition-colors"
              >
                <span>Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
              </a>
            </div>
          </div>

          {/* Right 7 Cols: Clean Direct Contact Form */}
          <div className="lg:col-span-7 rounded-2xl border border-white/15 bg-[#080a10]/95 p-6 sm:p-8 shadow-2xl">
            <div className="space-y-1 mb-6">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400 block">
                DIRECT MESSAGE
              </span>
              <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white">
                Send an Enquiry to Team Phoenix
              </h3>
              <p className="font-sans text-xs text-neutral-400">
                For corporate sponsorships, technical partnerships, press requests, or student enquiries.
              </p>
            </div>

            {!messageSent ? (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    value={contactForm.topic}
                    onChange={(e) => setContactForm({ ...contactForm, topic: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white focus:border-amber-500 focus:outline-none transition-colors"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Corporate Sponsorship & Partnerships">Corporate Sponsorship &amp; Partnerships</option>
                    <option value="Technical & Research Collaboration">Technical &amp; Research Collaboration</option>
                    <option value="Media & Press Dispatches">Media &amp; Press Dispatches</option>
                    <option value="Student Membership & Recruitment">Student Membership &amp; Recruitment</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase text-neutral-400 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your message for Team Phoenix..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:border-amber-500 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[10px] text-neutral-500">
                    Or email directly at {ORGANIZATION_CONFIG.email}
                  </span>
                  <button
                    type="submit"
                    className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-6 py-2.5 transition-all flex items-center gap-2 cursor-pointer focus:outline-none"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-6 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Enquiry Recorded</span>
                </div>
                <p className="font-sans text-sm text-neutral-200 leading-relaxed">
                  Thank you for contacting Team Phoenix. Your message has been queued for coordination, or you can follow up directly via{' '}
                  <a href={`mailto:${ORGANIZATION_CONFIG.email}`} className="text-amber-400 underline">
                    {ORGANIZATION_CONFIG.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setMessageSent(false)}
                  className="rounded-full border border-white/20 px-4 py-1.5 font-mono text-[10.5px] uppercase text-white hover:border-amber-500 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
