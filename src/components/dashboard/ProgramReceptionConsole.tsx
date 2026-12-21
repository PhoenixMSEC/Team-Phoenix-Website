import React, { useState } from 'react';
import { 
  Calendar, 
  Users, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  BookOpen, 
  ShieldCheck, 
  Coffee,
  Plus
} from 'lucide-react';
import { PilotProfile } from '../../types/auth';
import { PhoenixDatabaseSchema } from '../../server/databaseStore';
import { soundEngine } from '../../utils/soundEngine';

interface ProgramReceptionConsoleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
}

export const ProgramReceptionConsole: React.FC<ProgramReceptionConsoleProps> = ({ user, db }) => {
  const isReception = user.officeBearerRoleId === 'reception-chair';
  const [activeTab, setActiveTab] = useState<'calendar' | 'workshops' | 'guests' | 'itineraries'>(
    isReception ? 'guests' : 'calendar'
  );

  // Activity Calendar
  const [eventsList] = useState([
    { id: 'EVT-01', title: 'Hands-On CFD Aerodynamic Meshing Bootcamp', date: '2026-11-26', venue: 'CAD/CAM Laboratory', organizer: 'Program Chair', status: 'SCHEDULED' },
    { id: 'EVT-02', title: 'Carbon Fiber Prepreg Vacuum Autoclave Workshop', date: '2026-12-02', venue: 'Composites Hangar', organizer: 'Program Chair', status: 'CONFIRMED' },
    { id: 'EVT-03', title: 'SAEINDIA BAJA 2027 Mock Virtual Presentation Defense', date: '2026-12-10', venue: 'Mech Seminar Hall', organizer: 'Program Chair & Faculty Advisor', status: 'PLANNED' }
  ]);

  // Guest & VIP Hospitality Registry
  const [guestsList] = useState([
    { id: 'GST-01', name: 'Dr. R. Venkatraman', designation: 'Senior Principal Scientist, CSIR-NAL Bangalore', purpose: 'Guest Lecture on UAV Perching Aeroelasticity', arrivalDate: '2026-12-04', accommodation: 'Mepco Main Guest House Suite A', status: 'RESERVED' },
    { id: 'GST-02', name: 'Mr. Arvind Swaminathan', designation: 'Technical Director, Tata Motors Off-Road R&D', purpose: 'BAJA 2027 Roll-Cage Scrutineering Review', arrivalDate: '2026-12-12', accommodation: 'Mepco Campus VIP Suite B', status: 'CONFIRMED' }
  ]);

  return (
    <div className="rounded-2xl border-2 border-yellow-500/40 bg-neutral-950/90 p-6 md:p-8 text-left space-y-6 shadow-2xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-yellow-400 uppercase tracking-widest font-bold mb-1">
            <Calendar className="w-4 h-4" />
            <span>PROGRAMS &amp; HOSPITALITY DIRECTORATE // CHAPTER X</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white font-['Space_Grotesk']">
            {isReception ? 'RECEPTION CHAIR GUEST HOSPITALITY CONSOLE' : 'PROGRAM CHAIR ACTIVITY & WORKSHOPS SUITE'}
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            {isReception 
              ? 'Distinguished guest coordination, VIP speaker travel itineraries, campus accommodation, and event welcome protocols.'
              : 'Annual activity calendar, hands-on engineering bootcamps, technical seminars, and competition timeline tracking.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-3 py-1.5 rounded-full border border-yellow-500/40 bg-yellow-500/10 text-yellow-300 font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            PROGRAM OPERATIONS
          </span>
        </div>
      </div>

      {/* Nav Subtabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-3">
        {[
          { id: 'calendar', label: 'Annual Activity Calendar', icon: Calendar },
          { id: 'workshops', label: 'Technical Bootcamps & Seminars', icon: BookOpen },
          { id: 'guests', label: 'VIP Guest & Hospitality Registry', icon: Coffee },
          { id: 'itineraries', label: 'Accommodation & Travel', icon: MapPin },
        ].map(tab => {
          const isSelected = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab(tab.id as any);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                isSelected 
                  ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUBTAB 1: ACTIVITY CALENDAR */}
      {activeTab === 'calendar' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-yellow-400 font-bold">
                Annual Activity &amp; Workshop Schedule (Program Chair)
              </h4>
              <p className="text-[11px] text-neutral-400">Coordinated with Department of Mechanical Engineering.</p>
            </div>
          </div>

          <div className="space-y-3">
            {eventsList.map(e => (
              <div key={e.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-yellow-400 font-bold">{e.id} &bull; {e.date}</span>
                    <span className="text-[10px] text-neutral-500">&bull; {e.venue}</span>
                  </div>
                  <h5 className="text-sm font-bold text-white font-['Space_Grotesk'] mt-1">{e.title}</h5>
                  <div className="text-[10px] text-neutral-400 mt-0.5">Organized by: {e.organizer}</div>
                </div>

                <span className="px-2.5 py-1 rounded text-[10px] font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0">
                  {e.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 2: GUEST HOSPITALITY (RECEPTION CHAIR) */}
      {activeTab === 'guests' && (
        <div className="space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-yellow-400 font-bold">
                Distinguished Guest &amp; Keynote Speaker Registry (Reception Chair)
              </h4>
              <p className="text-[11px] text-neutral-400">Hospitality and campus VIP hosting protocols under Chapter X.</p>
            </div>
          </div>

          <div className="space-y-3">
            {guestsList.map(g => (
              <div key={g.id} className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400 font-bold">{g.id}</span>
                    <span className="text-white font-bold text-sm font-['Space_Grotesk']">{g.name}</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                    {g.status}
                  </span>
                </div>

                <div className="text-[11px] text-neutral-300">{g.designation}</div>
                <div className="text-[10.5px] text-neutral-400">Purpose: {g.purpose}</div>
                <div className="flex items-center justify-between text-[10px] text-neutral-500 pt-1 border-t border-neutral-900">
                  <span>Arrival: <strong className="text-neutral-200">{g.arrivalDate}</strong></span>
                  <span>Accommodation: <strong className="text-neutral-200">{g.accommodation}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3 & 4 FALLBACK */}
      {(activeTab === 'workshops' || activeTab === 'itineraries') && (
        <div className="p-5 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-3 font-mono text-xs">
          <h4 className="text-xs uppercase tracking-widest text-yellow-400 font-bold">
            Hospitality &amp; Event Logistics Protocols
          </h4>
          <p className="text-xs text-neutral-300">
            Dedicated campus security clearance, guest honorarium requisition, and vehicle transit escort provided under Faculty Advisor Dr. J. Thanikachalam's institutional patronage.
          </p>
        </div>
      )}
    </div>
  );
};
