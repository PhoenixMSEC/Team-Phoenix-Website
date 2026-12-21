import React, { useState } from 'react';
import { X, Download, CheckCircle2, FileText, Send, Building2, User, Mail, Phone } from 'lucide-react';
import { ORGANIZATION_CONFIG } from '../data/organization';

interface ProspectusModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProject?: string;
}

export const ProspectusModal: React.FC<ProspectusModalProps> = ({
  isOpen,
  onClose,
  defaultProject = "General Ecosystem Prospectus"
}) => {
  const [formData, setFormData] = useState({
    orgName: '',
    contactPerson: '',
    designation: '',
    email: '',
    phone: '',
    project: defaultProject,
    requestedFormat: 'direct_download' as 'direct_download' | 'email_dispatch'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);

    setTimeout(() => {
      setIsGenerating(false);
      setIsSubmitted(true);

      // Trigger synthetic download of prospectus brief if selected
      if (formData.requestedFormat === 'direct_download') {
        const textContent = `TEAM PHOENIX — CORPORATE PARTNERSHIP PROSPECTUS (2026-2027)
SAEINDIA Collegiate Club, Mepco Schlenk Engineering College (Autonomous), Sivakasi
Tagline: ${ORGANIZATION_CONFIG.tagline}
Official Email: ${ORGANIZATION_CONFIG.email}

REQUEST DETAILS:
Organization: ${formData.orgName}
Contact: ${formData.contactPerson} (${formData.designation})
Official Email: ${formData.email}
Phone: ${formData.phone}
Target Focus: ${formData.project}

SUMMARY OF COLLABORATION TIERS:
1. Founding Partner: Strategic association, premier chassis & UAV title branding, priority campus recruitment.
2. Principal Partner: Major sidepod & nose placement, student technical engagement, telemetry reports.
3. Associate Partner: Targeted subsystem support, digital directory, competition acknowledgement.
4. Supporting Partner: Modular component & tooling support, workshop recognition.

SURFACE PLACEMENTS:
- SAE BAJA & Formula Student Spaceframe Chassis
- AERIS Long-Endurance UAV Airframe
- IGNIS RC Scale Racing Chassis
- Team Competition Apparel & Paddock Displays

CONTACT & VERIFICATION:
To finalize official memorandums of understanding (MoU) or schedule technical briefings:
Email: ${ORGANIZATION_CONFIG.email}
Address: ${ORGANIZATION_CONFIG.addressFull}
`;
        const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `TEAM_PHOENIX_PROSPECTUS_${formData.orgName.replace(/\s+/g, '_') || 'OVERVIEW'}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl bg-phoenix-charcoal border border-phoenix-border shadow-2xl rounded-sm overflow-hidden p-6 md:p-8 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-phoenix-mutedGrey hover:text-phoenix-warmWhite hover:bg-phoenix-graphite rounded-sm transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-phoenix-orange/10 border border-phoenix-orange/30 rounded-xs text-phoenix-orange">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="font-mono-telemetry text-xs text-phoenix-orange uppercase tracking-wider font-semibold">
                  Official Document Request
                </span>
                <h3 className="text-xl md:text-2xl font-bold uppercase text-phoenix-warmWhite tracking-tight">
                  Sponsorship Prospectus
                </h3>
              </div>
            </div>

            <p className="text-xs md:text-sm text-phoenix-mutedGrey mb-6 leading-relaxed">
              Access comprehensive technical specifications, verified deliverables matrix, surface branding schematics, and financial breakdowns for the 2026-27 engineering season.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-telemetry uppercase text-phoenix-mutedGrey mb-1.5">
                    Organisation / Company *
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-phoenix-slate absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Bosch, Larsen & Toubro"
                      value={formData.orgName}
                      onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                      className="w-full bg-phoenix-graphite/50 border border-phoenix-border text-phoenix-warmWhite text-xs rounded-sm pl-9 pr-3 py-2.5 focus:border-phoenix-orange focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono-telemetry uppercase text-phoenix-mutedGrey mb-1.5">
                    Contact Person *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-phoenix-slate absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className="w-full bg-phoenix-graphite/50 border border-phoenix-border text-phoenix-warmWhite text-xs rounded-sm pl-9 pr-3 py-2.5 focus:border-phoenix-orange focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-telemetry uppercase text-phoenix-mutedGrey mb-1.5">
                    Official Work Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-phoenix-slate absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-phoenix-graphite/50 border border-phoenix-border text-phoenix-warmWhite text-xs rounded-sm pl-9 pr-3 py-2.5 focus:border-phoenix-orange focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono-telemetry uppercase text-phoenix-mutedGrey mb-1.5">
                    Phone / Mobile *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-phoenix-slate absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-phoenix-graphite/50 border border-phoenix-border text-phoenix-warmWhite text-xs rounded-sm pl-9 pr-3 py-2.5 focus:border-phoenix-orange focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono-telemetry uppercase text-phoenix-mutedGrey mb-1.5">
                  Project or Platform of Primary Interest
                </label>
                <select
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  className="w-full bg-phoenix-graphite/50 border border-phoenix-border text-phoenix-warmWhite text-xs rounded-sm px-3 py-2.5 focus:border-phoenix-orange focus:outline-none transition-colors"
                >
                  <option value="General Ecosystem Prospectus">Comprehensive Ecosystem Prospectus (All Divisions)</option>
                  <option value="Autonomous Ground Vehicle (AGV)">Autonomous Ground Vehicle (AGV) Programme</option>
                  <option value="AERIS UAV & Drone Perching">AERIS UAV & Drone Perching Mechanism</option>
                  <option value="NIDAR Autonomous Defense Platform">NIDAR Autonomous Defense Platform</option>
                  <option value="Formula Bharat & SAE BAJA">Formula Bharat & SAE BAJA Vehicle Programmes</option>
                  <option value="Bio-Inspired Engineering R&D">Bio-Inspired Engineering & Soft Robotics</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="w-full py-3 px-6 bg-phoenix-orange hover:bg-phoenix-darkOrange text-white font-mono-telemetry text-xs uppercase tracking-wider font-bold rounded-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-phoenix-orange/20 disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Generating Custom Prospectus...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Download Corporate Prospectus</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold uppercase text-phoenix-warmWhite tracking-tight">
              Prospectus Generated
            </h3>

            <p className="text-xs text-phoenix-mutedGrey max-w-sm mx-auto leading-relaxed">
              Your official TEAM PHOENIX partnership dossier for <strong className="text-phoenix-warmWhite">{formData.orgName}</strong> has been generated and initiated for download.
            </p>

            <div className="p-4 bg-phoenix-graphite/40 border border-phoenix-border rounded-sm text-left font-mono-telemetry text-xs space-y-1">
              <div className="text-phoenix-orange font-bold uppercase">Dispatch Summary</div>
              <div className="text-phoenix-mutedGrey">Recipient: {formData.contactPerson} ({formData.email})</div>
              <div className="text-phoenix-mutedGrey">Focus: {formData.project}</div>
              <div className="text-phoenix-mutedGrey">Routing: Department of Mechanical Engineering, Mepco Schlenk Engineering College</div>
            </div>

            <button
              onClick={onClose}
              className="mt-6 px-6 py-2.5 bg-phoenix-border hover:bg-phoenix-borderLight text-phoenix-warmWhite font-mono-telemetry text-xs uppercase tracking-wider rounded-sm transition-colors"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
