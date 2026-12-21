import React, { useState } from 'react';
import { Shield, Sparkles, CheckCircle2 } from 'lucide-react';
import { BRANDING_PLACEMENT_REGIONS } from '../data/partnerships';

type PlatformKey = 'vehicle' | 'uav' | 'rc' | 'apparel' | 'digital';

export const BrandingPlacementMap: React.FC = () => {
  const [activePlatform, setActivePlatform] = useState<PlatformKey>('vehicle');

  const platforms: { key: PlatformKey; label: string; icon: string }[] = [
    { key: 'vehicle', label: 'BAJA & Formula Vehicle', icon: 'Car' },
    { key: 'uav', label: 'AERIS UAV Airframe', icon: 'Plane' },
    { key: 'rc', label: 'IGNIS RC Platform', icon: 'Radio' },
    { key: 'apparel', label: 'Apparel & Paddock Gear', icon: 'Shirt' },
    { key: 'digital', label: 'Digital & Event Displays', icon: 'Monitor' }
  ];

  return (
    <div className="bg-phoenix-graphite/40 border border-phoenix-border rounded-sm overflow-hidden p-6 md:p-8">
      {/* Platform Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-phoenix-border pb-4">
        {platforms.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActivePlatform(tab.key)}
            className={`font-mono-telemetry text-xs uppercase px-4 py-2.5 rounded-sm transition-all duration-200 font-semibold flex items-center gap-2 ${
              activePlatform === tab.key
                ? 'bg-phoenix-orange text-white shadow-lg shadow-phoenix-orange/20'
                : 'bg-phoenix-charcoal text-phoenix-mutedGrey hover:text-phoenix-warmWhite hover:bg-phoenix-border'
            }`}
          >
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Visual Canvas Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Interactive Diagram / Schematic */}
        <div className="lg:col-span-7 bg-phoenix-charcoalDark/80 border border-phoenix-border p-6 rounded-sm relative min-h-[340px] flex flex-col justify-center items-center">
          <div className="absolute top-3 left-3 flex items-center gap-2 font-mono-telemetry text-[11px] text-phoenix-mutedGrey uppercase">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Interactive Surface Telemetry - {activePlatform.toUpperCase()}</span>
          </div>

          {activePlatform === 'vehicle' && (
            <div className="w-full max-w-md py-6">
              {/* Technical SVG schematic of open-wheel / baja chassis with branding callouts */}
              <svg viewBox="0 0 500 220" className="w-full h-auto drop-shadow-md">
                {/* Vehicle Chassis Outline */}
                <path
                  d="M 50 150 L 100 150 L 120 120 L 220 110 L 290 70 L 370 70 L 410 130 L 460 150 L 450 170 L 50 170 Z"
                  fill="#1E2228"
                  stroke="#3F4652"
                  strokeWidth="2"
                />
                {/* Wheels */}
                <circle cx="100" cy="165" r="32" fill="#121418" stroke="#F26A21" strokeWidth="3" />
                <circle cx="100" cy="165" r="14" fill="#292D33" />
                <circle cx="410" cy="165" r="32" fill="#121418" stroke="#F26A21" strokeWidth="3" />
                <circle cx="410" cy="165" r="14" fill="#292D33" />
                
                {/* Roll Cage Tube Structure */}
                <polyline points="220,110 270,40 370,40 400,120" fill="none" stroke="#8A9099" strokeWidth="2.5" strokeDasharray="3 3" />
                <line x1="270" y1="40" x2="290" y2="70" stroke="#8A9099" strokeWidth="2" />
                <line x1="330" y1="40" x2="330" y2="105" stroke="#8A9099" strokeWidth="2" />

                {/* Rear Wing */}
                <rect x="420" y="50" width="60" height="15" fill="#292D33" stroke="#F26A21" strokeWidth="1.5" />
                <line x1="430" y1="65" x2="430" y2="135" stroke="#3F4652" strokeWidth="2" />

                {/* Callout 1: Front Nose / Hood [BRAND LOGO] */}
                <g className="cursor-pointer hover:opacity-90">
                  <rect x="130" y="125" width="85" height="24" rx="2" fill="#F26A21" />
                  <text x="172" y="141" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    BRAND LOGO
                  </text>
                  <line x1="172" y1="125" x2="172" y2="90" stroke="#F26A21" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx="172" cy="90" r="3" fill="#F26A21" />
                  <text x="172" y="80" fill="#F26A21" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    Primary Hood (Founding)
                  </text>
                </g>

                {/* Callout 2: Sidepod [BRAND LOGO] */}
                <g className="cursor-pointer hover:opacity-90">
                  <rect x="235" y="125" width="90" height="26" rx="2" fill="#292D33" stroke="#FF8C38" strokeWidth="1.5" />
                  <text x="280" y="142" fill="#FF8C38" fontSize="9" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    BRAND LOGO
                  </text>
                  <line x1="280" y1="151" x2="280" y2="185" stroke="#FF8C38" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx="280" cy="185" r="3" fill="#FF8C38" />
                  <text x="280" y="200" fill="#FF8C38" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    Lateral Sidepod (Principal)
                  </text>
                </g>

                {/* Callout 3: Rear Wing Endplate [BRAND LOGO] */}
                <g className="cursor-pointer hover:opacity-90">
                  <rect x="425" y="20" width="70" height="20" rx="2" fill="#17191D" stroke="#8A9099" strokeWidth="1" />
                  <text x="460" y="34" fill="#F7F6F2" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    BRAND LOGO
                  </text>
                  <line x1="460" y1="40" x2="460" y2="50" stroke="#8A9099" strokeWidth="1" />
                </g>
              </svg>
            </div>
          )}

          {activePlatform === 'uav' && (
            <div className="w-full max-w-md py-6">
              {/* Technical SVG schematic of AERIS UAV */}
              <svg viewBox="0 0 500 220" className="w-full h-auto drop-shadow-md">
                {/* UAV Fuselage & Wings */}
                <ellipse cx="250" cy="110" rx="35" ry="90" fill="#1E2228" stroke="#3F4652" strokeWidth="2" />
                {/* Main Wing */}
                <path d="M 60 95 L 250 105 L 440 95 L 430 120 L 250 125 L 70 120 Z" fill="#292D33" stroke="#F26A21" strokeWidth="1.5" />
                {/* Tail Wing */}
                <path d="M 180 185 L 250 190 L 320 185 L 310 198 L 250 200 L 190 198 Z" fill="#292D33" stroke="#8A9099" strokeWidth="1" />

                {/* Callout Main Wing Span [BRAND LOGO] */}
                <g>
                  <rect x="110" y="100" width="85" height="18" rx="2" fill="#F26A21" />
                  <text x="152" y="113" fill="#FFFFFF" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    BRAND LOGO
                  </text>
                  <line x1="152" y1="100" x2="152" y2="60" stroke="#F26A21" strokeWidth="1" strokeDasharray="2 2" />
                  <text x="152" y="50" fill="#F26A21" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    Left Wing Span (Founding)
                  </text>
                </g>

                <g>
                  <rect x="305" y="100" width="85" height="18" rx="2" fill="#F26A21" />
                  <text x="347" y="113" fill="#FFFFFF" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    BRAND LOGO
                  </text>
                  <line x1="347" y1="100" x2="347" y2="60" stroke="#F26A21" strokeWidth="1" strokeDasharray="2 2" />
                  <text x="347" y="50" fill="#F26A21" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                    Right Wing Span (Principal)
                  </text>
                </g>

                {/* Fuselage Nose */}
                <rect x="220" y="30" width="60" height="18" rx="2" fill="#FF8C38" />
                <text x="250" y="43" fill="#FFFFFF" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  BRAND LOGO
                </text>
              </svg>
            </div>
          )}

          {activePlatform === 'rc' && (
            <div className="w-full max-w-md py-6 text-center">
              <svg viewBox="0 0 450 180" className="w-full h-auto drop-shadow-md">
                <rect x="80" y="50" width="290" height="90" rx="20" fill="#1E2228" stroke="#F26A21" strokeWidth="2" />
                <circle cx="120" cy="140" r="24" fill="#121418" stroke="#3F4652" strokeWidth="2" />
                <circle cx="330" cy="140" r="24" fill="#121418" stroke="#3F4652" strokeWidth="2" />
                <rect x="340" y="30" width="60" height="20" rx="3" fill="#292D33" stroke="#F26A21" />
                <text x="370" y="44" fill="#F26A21" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  BRAND LOGO
                </text>
                <rect x="150" y="70" width="150" height="30" rx="4" fill="#F26A21" />
                <text x="225" y="89" fill="#FFFFFF" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  BRAND LOGO (Roof/Hood)
                </text>
              </svg>
            </div>
          )}

          {activePlatform === 'apparel' && (
            <div className="w-full max-w-md py-6 text-center">
              <svg viewBox="0 0 400 200" className="w-full h-auto drop-shadow-md">
                {/* Polo / Race Suit Silhouette */}
                <path d="M 130 40 L 170 30 L 230 30 L 270 40 L 320 80 L 280 110 L 255 90 L 255 180 L 145 180 L 145 90 L 120 110 L 80 80 Z" fill="#1E2228" stroke="#3F4652" strokeWidth="2" />
                {/* Collar */}
                <polygon points="170,30 200,65 230,30" fill="#292D33" stroke="#F26A21" strokeWidth="1" />
                {/* Chest Logo 1 */}
                <rect x="155" y="75" width="40" height="16" rx="2" fill="#F26A21" />
                <text x="175" y="86" fill="#FFF" fontSize="6" fontFamily="monospace" textAnchor="middle" fontWeight="bold">LOGO</text>
                {/* Chest Logo 2 (Principal) */}
                <rect x="205" y="75" width="40" height="16" rx="2" fill="#FF8C38" />
                <text x="225" y="86" fill="#FFF" fontSize="6" fontFamily="monospace" textAnchor="middle" fontWeight="bold">LOGO</text>
                {/* Large Center Sponsor */}
                <rect x="160" y="110" width="80" height="26" rx="2" fill="#292D33" stroke="#F26A21" strokeWidth="1" />
                <text x="200" y="126" fill="#F7F6F2" fontSize="8" fontFamily="monospace" textAnchor="middle" fontWeight="bold">BRAND LOGO</text>
              </svg>
            </div>
          )}

          {activePlatform === 'digital' && (
            <div className="w-full max-w-md py-6 text-center font-mono-telemetry">
              <div className="border border-phoenix-border bg-phoenix-graphite/60 p-4 rounded-sm text-left">
                <div className="flex items-center justify-between pb-2 border-b border-phoenix-border mb-3">
                  <span className="text-xs text-phoenix-orange font-bold uppercase">Digital Flagship Placements</span>
                  <span className="text-[10px] text-emerald-400">GLOBAL ACCESSIBILITY</span>
                </div>
                <div className="space-y-2 text-xs text-phoenix-mutedGrey">
                  <div className="flex items-center justify-between p-2 bg-phoenix-charcoal rounded-xs">
                    <span>Homepage Partner Shelf</span>
                    <span className="text-phoenix-warmWhite font-semibold">Header Tier - Logo & Link</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-phoenix-charcoal rounded-xs">
                    <span>Dedicated Technical Case Studies</span>
                    <span className="text-phoenix-warmWhite font-semibold">Joint Innovation Features</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-phoenix-charcoal rounded-xs">
                    <span>Competition Press Releases</span>
                    <span className="text-phoenix-warmWhite font-semibold">National Distribution</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 text-center">
            <span className="font-mono-telemetry text-[11px] text-phoenix-mutedGrey tracking-wider uppercase">
              All representations sample only. Actual surface areas adhere strictly to competition regulations.
            </span>
          </div>
        </div>

        {/* Right: Detailed Placement Guide & Regulations */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-phoenix-orange" />
            <h3 className="text-lg font-bold uppercase tracking-tight text-phoenix-warmWhite">
              Surface Allocation Matrix
            </h3>
          </div>
          <p className="text-xs text-phoenix-mutedGrey leading-relaxed">
            Surface branding allocations are engineered for optimal visibility during high-speed dynamic competition heats, pit walks, and broadcast streams.
          </p>

          <div className="space-y-3 pt-2">
            {BRANDING_PLACEMENT_REGIONS.map((item, idx) => (
              <div
                key={idx}
                className="p-3.5 bg-phoenix-charcoal/60 border border-phoenix-border rounded-sm hover:border-phoenix-orange/30 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono-telemetry text-xs font-bold text-phoenix-warmWhite uppercase">
                    {item.surface}
                  </span>
                  <span className="font-mono-telemetry text-[10px] px-2 py-0.5 rounded-xs bg-phoenix-orange/10 text-phoenix-orange border border-phoenix-orange/20">
                    {item.tierEligibility}
                  </span>
                </div>
                <p className="text-xs text-phoenix-mutedGrey">
                  {item.visibility}
                </p>
              </div>
            ))}
          </div>

          <div className="p-3.5 bg-phoenix-charcoal border-l-2 border-phoenix-orange text-[11px] text-phoenix-mutedGrey">
            <span className="font-bold text-phoenix-warmWhite uppercase">Regulatory Disclaimer:</span> Exact dimensions, surface positions, and co-branding guidelines are subject to host sanctioning body rulebooks (SAEINDIA, Formula Bharat, DGCA) and institutional approval.
          </div>
        </div>
      </div>
    </div>
  );
};
