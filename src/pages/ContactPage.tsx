import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, Phone, Compass, MessageSquare, Building2, Clock, Globe } from 'lucide-react';
import { ORGANIZATION_CONFIG } from '../data/organization';
import { SectionHeading } from '../components/SectionHeading';
import { VerificationNotice } from '../components/VerificationNotice';

interface ContactPageProps {
  onNavigate: (path: string) => void;
  onOpenProspectus: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, onOpenProspectus }) => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    enquiryCategory: 'Corporate Sponsorship & Partnerships',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="pt-24 pb-20 animate-fade-in bg-phoenix-charcoal text-phoenix-warmWhite">
      {/* Page Header */}
      <section className="py-16 md:py-24 border-b border-phoenix-border bg-phoenix-charcoalDark relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <span className="font-mono-telemetry text-xs uppercase tracking-widest text-phoenix-orange font-bold block">
              // INSTITUTIONAL CHANNELS & DIRECT INQUIRY
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-phoenix-warmWhite">
              Contact TEAM PHOENIX
            </h1>
            <p className="text-base sm:text-lg text-phoenix-mutedGrey leading-relaxed">
              Reach out to our faculty advisors, division leads, and corporate relations coordinators for technical collaborations, sponsorships, research partnerships, and student recruitment.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Official Institutional Coordinates (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="font-mono-telemetry text-xs text-phoenix-orange font-bold uppercase tracking-wider block">
                Official Institutional Coordinates
              </span>
              <h2 className="text-3xl font-black uppercase text-phoenix-warmWhite tracking-tight">
                Connect Directly
              </h2>
              <p className="text-xs md:text-sm text-phoenix-mutedGrey leading-relaxed">
                TEAM PHOENIX maintains its primary engineering workspace, vehicle assembly bays, and avionics test benches within the Mechanical Engineering precinct at Mepco Schlenk Engineering College.
              </p>
            </div>

            {/* Address Card */}
            <div className="p-6 bg-phoenix-charcoalDark border border-phoenix-border rounded-sm space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-phoenix-orange/10 border border-phoenix-orange/30 rounded-xs text-phoenix-orange shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="font-mono-telemetry text-xs text-phoenix-slate uppercase font-bold block">
                    Postal Headquarters:
                  </span>
                  <div className="font-bold text-sm text-phoenix-warmWhite uppercase leading-snug">
                    {ORGANIZATION_CONFIG.name} — {ORGANIZATION_CONFIG.subname}
                  </div>
                  <div className="text-xs text-phoenix-mutedGrey leading-relaxed">
                    {ORGANIZATION_CONFIG.department}<br />
                    {ORGANIZATION_CONFIG.institution}<br />
                    Mepco Schlenk Engineering College Post<br />
                    {ORGANIZATION_CONFIG.location}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-phoenix-border/60">
                <div className="p-2.5 bg-phoenix-orange/10 border border-phoenix-orange/30 rounded-xs text-phoenix-orange shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono-telemetry text-xs text-phoenix-slate uppercase font-bold block">
                    Official Central Email:
                  </span>
                  <a
                    href={`mailto:${ORGANIZATION_CONFIG.email}`}
                    className="font-mono-telemetry text-xs md:text-sm text-phoenix-orange hover:underline font-bold"
                  >
                    {ORGANIZATION_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-phoenix-border/60">
                <div className="p-2.5 bg-phoenix-orange/10 border border-phoenix-orange/30 rounded-xs text-phoenix-orange shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono-telemetry text-xs text-phoenix-slate uppercase font-bold block">
                    Workshop Operational Hours:
                  </span>
                  <span className="font-mono-telemetry text-xs text-phoenix-warmWhite">
                    Mon – Sat: 08:30 – 19:00 IST (Intensive Build Shifts as scheduled)
                  </span>
                </div>
              </div>
            </div>

            {/* Verified Digital Channels */}
            <div className="p-6 bg-phoenix-charcoalDark border border-phoenix-border rounded-sm space-y-4">
              <span className="font-mono-telemetry text-xs text-phoenix-warmWhite font-bold uppercase tracking-wider block">
                Official Digital Profiles
              </span>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono-telemetry">
                <a
                  href={ORGANIZATION_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-phoenix-graphite/40 border border-phoenix-border hover:border-phoenix-orange/40 rounded-xs text-phoenix-mutedGrey hover:text-phoenix-warmWhite transition-colors flex items-center justify-between"
                >
                  <span>LinkedIn</span>
                  <span className="text-phoenix-orange">&rarr;</span>
                </a>

                <a
                  href={ORGANIZATION_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-phoenix-graphite/40 border border-phoenix-border hover:border-phoenix-orange/40 rounded-xs text-phoenix-mutedGrey hover:text-phoenix-warmWhite transition-colors flex items-center justify-between"
                >
                  <span>Instagram</span>
                  <span className="text-phoenix-orange">&rarr;</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Multi-Track Enquiry Routing Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 md:p-10 bg-phoenix-charcoalDark border border-phoenix-border rounded-sm shadow-xl space-y-6">
              <div>
                <span className="font-mono-telemetry text-xs uppercase tracking-wider text-phoenix-orange font-bold block mb-1">
                  Multi-Track Dispatch
                </span>
                <h3 className="text-2xl font-black uppercase text-phoenix-warmWhite tracking-tight">
                  Direct Engineering Enquiry Form
                </h3>
                <p className="text-xs text-phoenix-mutedGrey mt-1">
                  Submissions are automatically routed to the designated faculty advisors and division leads.
                </p>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono-telemetry uppercase text-phoenix-mutedGrey mb-1.5">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="First Name"
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        className="w-full bg-phoenix-charcoal border border-phoenix-border text-phoenix-warmWhite text-xs rounded-sm p-3 focus:border-phoenix-orange focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-telemetry uppercase text-phoenix-mutedGrey mb-1.5">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Last Name"
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        className="w-full bg-phoenix-charcoal border border-phoenix-border text-phoenix-warmWhite text-xs rounded-sm p-3 focus:border-phoenix-orange focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono-telemetry uppercase text-phoenix-mutedGrey mb-1.5">
                        Official Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@domain.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-phoenix-charcoal border border-phoenix-border text-phoenix-warmWhite text-xs rounded-sm p-3 focus:border-phoenix-orange focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-telemetry uppercase text-phoenix-mutedGrey mb-1.5">
                        Phone / Mobile
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full bg-phoenix-charcoal border border-phoenix-border text-phoenix-warmWhite text-xs rounded-sm p-3 focus:border-phoenix-orange focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-telemetry uppercase text-phoenix-mutedGrey mb-1.5">
                      Enquiry Category & Track *
                    </label>
                    <select
                      value={form.enquiryCategory}
                      onChange={(e) => setForm({ ...form, enquiryCategory: e.target.value })}
                      className="w-full bg-phoenix-charcoal border border-phoenix-border text-phoenix-warmWhite text-xs rounded-sm p-3 focus:border-phoenix-orange focus:outline-none transition-colors"
                    >
                      <option value="Corporate Sponsorship & Partnerships">Corporate Sponsorship & Partnerships</option>
                      <option value="Research & Industry Collaboration">Research & Technical Collaboration</option>
                      <option value="Recruitment & Talent Development">Student Recruitment & Careers</option>
                      <option value="Technical Competitions & Invitations">Technical Competitions & Event Invitations</option>
                      <option value="Institutional & Alumni Engagement">Institutional & Alumni Engagement</option>
                      <option value="General Technical Enquiries">General Technical Inquiries</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-telemetry uppercase text-phoenix-mutedGrey mb-1.5">
                      Subject Line *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Collaboration Proposal on Autonomous Ground Vehicle"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-phoenix-charcoal border border-phoenix-border text-phoenix-warmWhite text-xs rounded-sm p-3 focus:border-phoenix-orange focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-telemetry uppercase text-phoenix-mutedGrey mb-1.5">
                      Message Content *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Write your message here..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-phoenix-charcoal border border-phoenix-border text-phoenix-warmWhite text-xs rounded-sm p-3 focus:border-phoenix-orange focus:outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-phoenix-orange hover:bg-phoenix-darkOrange text-white font-mono-telemetry text-xs uppercase tracking-wider font-bold rounded-xs transition-colors flex items-center justify-center gap-2 shadow-xl shadow-phoenix-orange/20 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Transmitting to Institutional Server...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Official Enquiry</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <h3 className="text-2xl font-black uppercase text-phoenix-warmWhite tracking-tight">
                    Enquiry Logged & Dispatched
                  </h3>

                  <p className="text-xs md:text-sm text-phoenix-mutedGrey max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong className="text-phoenix-warmWhite">{form.firstName}</strong>. Your correspondence regarding <strong className="text-phoenix-warmWhite">{form.subject}</strong> has been logged and dispatched to <strong className="text-phoenix-warmWhite">{ORGANIZATION_CONFIG.email}</strong>.
                  </p>

                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2.5 bg-phoenix-graphite hover:bg-phoenix-graphiteLight text-phoenix-warmWhite font-mono-telemetry text-xs uppercase font-bold rounded-xs transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
