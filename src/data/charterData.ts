export interface CharterSection {
  id: string;
  number: string;
  title: string;
  content: string[];
  subsections?: {
    letter: string;
    title: string;
    items: string[];
  }[];
}

export interface CharterChapter {
  id: string;
  number: string;
  roman: string;
  title: string;
  subtitle: string;
  summary: string;
  sections: CharterSection[];
}

export const CHARTER_METADATA = {
  title: 'Team Phoenix Official Charter V1.0',
  version: 'Version 1.0 (2026–2027)',
  organization: 'TEAM PHOENIX',
  collegiateClub: 'SAEINDIA Collegiate Club',
  institution: 'Mepco Schlenk Engineering College (Autonomous), Sivakasi, Tamil Nadu, India',
  motto: 'Rebuild. Reinvent. Rise.',
  ratificationDate: '2026–2027 Academic Session',
  foundingTerm: 'Academic Year 2026–2027',
  totalPages: 268,
  totalChapters: 13,
  pdfPath: '/assets/docs/Team-Phoenix-Charter-V1.0.pdf'
};

export const CHARTER_PREAMBLE = {
  text: `We, the members of TEAM PHOENIX operating under the SAEINDIA Collegiate Club of Mepco Schlenk Engineering College, united by our collective passion for engineering, innovation, scientific thinking, technical excellence, and collaborative growth, do hereby establish this Charter as the foundational framework governing the identity, structure, principles, operations, responsibilities, and long-term vision of the organization.`,
  extendedCommitments: [
    'Promoting a culture of engineering innovation and technical curiosity',
    'Encouraging practical learning through real-world projects and competitions',
    'Fostering discipline, professionalism, and accountability in all activities',
    'Upholding technical integrity, ethical conduct, and responsible engineering practices',
    'Developing leadership, teamwork, communication, and organizational capability',
    'Ensuring continuity through mentorship, documentation, and knowledge transfer',
    'Creating opportunities for skill development, industrial exposure, and research-oriented growth',
    'Representing the institution with excellence, dignity, and professionalism at regional, national, and international platforms'
  ],
  coreTenets: [
    {
      label: 'Rebuild',
      desc: 'Resilience through adversity — rebuilding and advancing the legacy of technical excellence through perseverance and structured documentation.'
    },
    {
      label: 'Reinvent',
      desc: 'Continuous innovation across aerial systems, vehicle engineering, embedded controls, simulation, and applied research.'
    },
    {
      label: 'Rise',
      desc: 'Ascending together through engineering excellence, teamwork, and institutional representation on national and international platforms.'
    }
  ]
};

export const CHARTER_CHAPTERS: CharterChapter[] = [
  {
    id: 'chapter-1',
    number: '1',
    roman: 'I',
    title: 'Formation, Name & Identity',
    subtitle: 'Sections 1–19 · Founding Authority & Scope',
    summary:
      'Establishes TEAM PHOENIX under the SAEINDIA Collegiate Club of Mepco Schlenk Engineering College (Autonomous), Sivakasi; defines the official name, the three core divisions (Aeris, Velocis, Ignis), motto, symbols, headquarters, equality protections, continuity mandate, and amendment baseline.',
    sections: [
      {
        id: 'sec-1-1',
        number: 'Section 1–2',
        title: 'Formation & Official Name',
        content: [
          'In pursuit of fostering engineering excellence, practical innovation, interdisciplinary collaboration, and competitive technical development within Mepco Schlenk Engineering College, TEAM PHOENIX is established as a student-driven technical organization functioning under the guidance of the Faculty Advisory Board and the SAEINDIA Collegiate Club.',
          'The official name of the organization shall be "TEAM PHOENIX", operating under the banner of SAEINDIA COLLEGIATE CLUB, Mepco Schlenk Engineering College (Autonomous), Sivakasi.'
        ]
      },
      {
        id: 'sec-1-3',
        number: 'Section 3–4',
        title: 'Meaning, Identity & Non-Political Nature',
        content: [
          'The name "PHOENIX" symbolizes rebirth, resilience, transformation, persistence, and the continuous rise from adversity toward excellence.',
          'TEAM PHOENIX shall remain non-political, student-driven, technically focused, and institution-oriented in all operations, acting as a technical engineering organization, competitive project body, and collaborative learning ecosystem.'
        ]
      },
      {
        id: 'sec-1-5',
        number: 'Section 5',
        title: 'Divisional Structure (Aeris · Velocis · Ignis)',
        content: [
          'TEAM PHOENIX executes engineering development and competition participation through three specialized divisions:'
        ],
        subsections: [
          {
            letter: 'A',
            title: 'PHOENIX AERIS — Aerial Systems Division',
            items: [
              'Responsible for Unmanned Aerial Vehicle (UAV) systems, drone technologies, flight systems, aerodynamics, avionics, and aerial mobility engineering.',
              'Represents TEAM PHOENIX in national and autonomous aerial engineering competitions.'
            ]
          },
          {
            letter: 'B',
            title: 'PHOENIX VELOCIS — Vehicle Engineering Division',
            items: [
              'Responsible for automotive engineering systems, off-road and formula vehicle development, chassis and suspension engineering, vehicle fabrication, powertrain systems, and mobility engineering.',
              'Participates in premier competitions including BAJA SAE, SUPRA SAE, Formula Bharat, and allied mobility challenges.'
            ]
          },
          {
            letter: 'C',
            title: 'PHOENIX IGNIS — RC & Foundation Engineering Division',
            items: [
              'Responsible for RC vehicle systems, entry-level engineering projects, technical skill development, prototyping, subsystem experimentation, and beginner-level training.',
              'Serves as the foundational engineering induction and grooming division preparing members for advanced participation in AERIS and VELOCIS.'
            ]
          }
        ]
      },
      {
        id: 'sec-1-7',
        number: 'Section 6–14',
        title: 'Authority, Motto, Headquarters & Language',
        content: [
          'The official motto of TEAM PHOENIX shall be: "Rebuild. Reinvent. Rise."',
          'The headquarters and principal operational base shall reside within Mepco Schlenk Engineering College, Sivakasi, Tamil Nadu, India, operating within the jurisdiction of Mepco Schlenk Engineering College and SAEINDIA.',
          'English shall serve as the official language of documentation, technical reporting, presentations, and organizational correspondence; regional language communication is permitted internally for operational convenience without conflicting with institutional documentation standards.',
          'Unauthorized usage or misrepresentation of TEAM PHOENIX’s name, emblem, division insignia, or branding is prohibited and subject to disciplinary review.'
        ]
      },
      {
        id: 'sec-1-15',
        number: 'Section 15–19',
        title: 'Equality, Continuity & Amendments Baseline',
        content: [
          'TEAM PHOENIX guarantees equal opportunity for participation, learning, contribution, leadership, and growth irrespective of department, academic year, gender, background, language, or prior technical experience (Section 17).',
          'All leadership bodies and members must contribute toward mentorship, documentation, and structured knowledge transfer across successive batches (Section 18). Amendments require leadership approval, Faculty Advisory consultation, and compliance with foundational Charter principles (Section 19).'
        ]
      }
    ]
  },
  {
    id: 'chapter-2',
    number: '2',
    roman: 'II',
    title: 'Vision, Objectives & Mission',
    subtitle: 'Sections 1–7 · Strategic Purpose & Philosophy',
    summary:
      'Sets forth TEAM PHOENIX’s institutional vision to build industry-ready engineers across mobility, aerospace, and manufacturing; specifies six core objectives and experiential engineering philosophy.',
    sections: [
      {
        id: 'sec-2-1',
        number: 'Section 1–2',
        title: 'Vision & Mission Statements',
        content: [
          'Vision: To become a nationally recognized student engineering organization within Mepco Schlenk Engineering College dedicated to technical innovation, practical engineering development, research-driven learning, and competitive excellence across mobility, aerospace, and manufacturing.',
          'Mission: Provide hands-on design, fabrication, analysis, prototyping, testing, and system-level engineering beyond conventional classroom curricula; compete at regional, national, and international levels; bridge theoretical learning with industrial application; and sustain a collaborative engineering culture.'
        ]
      },
      {
        id: 'sec-2-3',
        number: 'Section 3',
        title: 'Six Core Objectives',
        content: [
          'TEAM PHOENIX advances its mission across six constitutional pillars:'
        ],
        subsections: [
          {
            letter: 'a',
            title: 'Technical Development & Competition Participation (b)',
            items: [
              'Design, simulation, fabrication, electronics integration, programming, testing, and system optimization.',
              'Active participation in SAEINDIA competitions, mobility engineering challenges, drone/UAV competitions, and innovation events.'
            ]
          },
          {
            letter: 'c',
            title: 'Innovation & Research & Skill Development (d)',
            items: [
              'Research-oriented thinking, experimentation, and multi-domain technological exploration.',
              'Developing technical competency, leadership, teamwork, communication, project management, and analytical rigor.'
            ]
          },
          {
            letter: 'e',
            title: 'Industrial Exposure & Institutional Representation (f)',
            items: [
              'Facilitating industry interaction, workshops, industrial visits, technical mentorship, and real-world engineering exposure.',
              'Representing Mepco Schlenk Engineering College with integrity and technical competence across regional, national, and international platforms.'
            ]
          }
        ]
      },
      {
        id: 'sec-2-4',
        number: 'Section 4–7',
        title: 'Long-Term Goals & Philosophy of Excellence',
        content: [
          'Ideas must be transformed into working systems; learning is driven through execution; leadership is earned through responsibility; and growth rests on perseverance, technical integrity, and engineering ethics.'
        ]
      }
    ]
  },
  {
    id: 'chapter-3',
    number: '3',
    roman: 'III',
    title: 'Organizational Structure & Governance',
    subtitle: 'Sections 1–4 & Portfolios · Constitutional Hierarchy',
    summary:
      'Codifies the six-tier internal hierarchy, the Faculty Advisory Board supervisory authority, and the comprehensive mandates, accountability, and succession procedures for every Collegiate Club Office Bearer and Executive Council portfolio.',
    sections: [
      {
        id: 'sec-3-1',
        number: 'Section 1–2',
        title: 'Organizational Governance & Six-Tier Hierarchy',
        content: [
          'Governance operates on professionalism, transparency, technical integrity, collaborative leadership, accountability, and institutional discipline so no leadership body or team functions independently of the Charter.',
          'The internal organizational hierarchy consists of six structured tiers: (1) Faculty Advisory Board, (2) SAEINDIA Collegiate Club Office Bearers, (3) TEAM PHOENIX Leadership Council, (4) Divisional Leadership Bodies, (5) Technical Subsystem Teams, and (6) General Members.'
        ]
      },
      {
        id: 'sec-3-3',
        number: 'Section 3',
        title: 'Faculty Advisory Board',
        content: [
          'Serves as the principal institutional advisory and supervisory authority—providing mentorship, ensuring regulatory compliance, reviewing and approving major activities, overseeing disciplinary and financial integrity, and safeguarding long-term continuity across student cohorts.'
        ]
      },
      {
        id: 'sec-3-4',
        number: 'Section 4',
        title: 'Collegiate Office Bearer Portfolios & Mandates',
        content: [
          'Each constitutional office holds defined jurisdiction, accountability, tenure limits, and formal handover obligations:'
        ],
        subsections: [
          {
            letter: '1',
            title: 'Student Chairperson & Student Vice Chairperson',
            items: [
              'Student Chairperson: Highest student executive authority responsible for leadership, governance, institutional coordination between the Faculty Advisory Board and teams, strategic direction, and operational oversight.',
              'Student Vice Chairperson: Secondary executive authority supporting inter-divisional coordination, operational supervision, conflict resolution, and acting continuity during Chairperson absence.'
            ]
          },
          {
            letter: '2',
            title: 'Administrative Secretariat (Secretary & Joint Secretary)',
            items: [
              'Secretary: Principal custodian of official records, meeting minutes, notices, resolutions, correspondence, and digital archives.',
              'Joint Secretary: Supporting administrative & documentation coordinator assisting with attendance records, scheduling, and cross-divisional communication workflow.'
            ]
          },
          {
            letter: '3',
            title: 'Programs, Hospitality & Communications (Program, Reception & Publicity Chairs)',
            items: [
              'Program Chair: Chief operational planning and execution coordinator for workshops, technical programs, competitions, and activity timelines.',
              'Reception Chair: Principal hospitality, guest/dignitary interaction, registration help-desk, and participant guidance coordinator operating under Program Chair and executive leadership.',
              'Publicity Chair: Chief media, branding, sponsor visibility, photography/videography, and public communication authority.'
            ]
          },
          {
            letter: '4',
            title: 'Membership, Treasury & Executive Council Members',
            items: [
              'Membership Chair: Principal onboarding, recruitment drives, division allocation, member databases, and retention administrator.',
              'Treasurer: Chief financial authority overseeing budgets, sponsorship fund tracking, fee administration, procurement records, and financial audits.',
              'Executive Council Members: Distributed supporting governance, operational assistance, and continuity personnel across batches and divisions.'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'chapter-4',
    number: '4',
    roman: 'IV',
    title: 'Divisional Structure & Technical Governance',
    subtitle: 'Sections 1–12 · Aeris, Velocis & Ignis Framework',
    summary:
      'Governs the semi-autonomous operation of Phoenix Aeris, Phoenix Velocis, and Phoenix Ignis, detailing divisional leadership structure, interdisciplinary collaboration, subsystem autonomy, and oversight.',
    sections: [
      {
        id: 'sec-4-1',
        number: 'Section 1–4',
        title: 'Divisional Framework & Regulated Autonomy',
        content: [
          'Phoenix Aeris (Aerial Systems), Phoenix Velocis (Vehicle Engineering), and Phoenix Ignis (RC & Foundation Engineering) operate as semi-autonomous technical engineering bodies for project execution, subsystem testing, and workflow management.',
          'All autonomy remains subject to TEAM PHOENIX governance, financial approvals, institutional regulations, and Faculty Advisory oversight. No division may operate outside Charter jurisdiction or withhold technical knowledge/archives.'
        ]
      },
      {
        id: 'sec-4-5',
        number: 'Section 5–12',
        title: 'Divisional Leadership, Collaboration & Subsystems',
        content: [
          'Each division is led through a structured technical framework comprising Division Captain, Division Vice Captain, Technical Leads, Subsystem Leads, Project Coordinators, and Operational Coordinators.',
          'Divisions collaborate freely across fabrication, electronics integration, CAD/simulation, testing, research, and sponsorship preparation (Section 6), establishing subsystems across Mechanical Systems, Electronics & Embedded, CAD & Simulation, Manufacturing, Testing, R&D, Software & Control, Aerodynamics, Powertrain, and Structural Analysis (Section 9).'
        ]
      }
    ]
  },
  {
    id: 'chapter-5',
    number: '5',
    roman: 'V',
    title: 'Technical Leadership & Subsystem Governance',
    subtitle: 'Sections 1–11 · Office of the Captain & Vice Captains',
    summary:
      'Establishes central technical leadership under the Office of the Captain and division-specific Vice Captains for Phoenix Aeris, Velocis, and Ignis, plus Technical Leads and technical accountability rules.',
    sections: [
      {
        id: 'sec-5-1',
        number: 'Section 1–3',
        title: 'Office of the Captain (Chief Technical Authority)',
        content: [
          'The central technical hierarchy consists of the Captain, Vice-Captain — PHOENIX AERIS, Vice-Captain — PHOENIX VELOCIS, Vice-Captain — PHOENIX IGNIS, Technical Leads, Subsystem Leads, Project Coordinators, and Operational Coordinators.',
          'The Captain serves as the highest student technical authority, chief engineering coordinator, and central technical review authority across all divisions—accountable to the Student Chairperson, organizational leadership, and Faculty Advisory Board.'
        ]
      },
      {
        id: 'sec-5-4',
        number: 'Section 4–11',
        title: 'Division Vice Captains, Technical Leads & Accountability',
        content: [
          'Vice Captain — PHOENIX AERIS directs UAV development, avionics, propulsion, flight control, and aerial validation; Vice Captain — PHOENIX VELOCIS directs chassis, suspension, braking, powertrain, and vehicle track testing; Vice Captain — PHOENIX IGNIS directs RC engineering, CAD/simulation induction, and foundational beginner prototyping.',
          'Specialized Technical Leads govern Mechanical, Electronics/Embedded, CAD/Simulation, Manufacturing, Software/Control, Aerodynamics, Testing, Documentation, and R&D subsystems. Engineering negligence, unsafe practices, or misuse of technical authority triggers technical review, suspension, or removal (Section 8).'
        ]
      }
    ]
  },
  {
    id: 'chapter-6',
    number: '6',
    roman: 'VI',
    title: 'Membership, Rights & Responsibilities',
    subtitle: 'Sections 1–20 · Categories, Induction & Welfare',
    summary:
      'Defines open non-discriminatory eligibility for Mepco students, eight formal membership categories, merit-based progression rules, attendance standards, grievance redressal, and alumni engagement.',
    sections: [
      {
        id: 'sec-6-1',
        number: 'Section 1–3',
        title: 'Eligibility & Eight Membership Categories',
        content: [
          'Membership is open to students of Mepco Schlenk Engineering College without discrimination on department, academic year, gender, language, or prior experience, subject to organizational onboarding and discipline.',
          'Chartered classifications include: (a) General Members, (b) Active Members, (c) Technical Members, (d) Core Members, (e) Executive Members, (f) Alumni Members, (g) Honorary Members (non-electoral), and (h) Probationary Members.'
        ]
      },
      {
        id: 'sec-6-4',
        number: 'Section 4–15',
        title: 'Rights, Merit Advancement & Participation Standards',
        content: [
          'Members hold equal rights to technical training, workshop access, fair treatment, constructive expression, competition applications, and voting where eligible.',
          'Advancement into Active, Technical, Core, or Leadership positions is strictly merit-oriented and contribution-based—never granted solely on academic seniority, personal association, or non-technical influence (Section 13). Workshop equipment and organizational property must be protected at all times (Section 6).'
        ]
      },
      {
        id: 'sec-6-16',
        number: 'Section 16–20',
        title: 'Code of Conduct, Grievances, Handover & Alumni',
        content: [
          'Section 17 guarantees non-retaliatory Grievance Redressal & Conflict Resolution before review bodies and Faculty Advisory authorities.',
          'Members holding leadership or assets must complete formal documentation handover and return property before resignation takes effect (Section 18). Section 19 & 20 establish Honours/Recognition and Alumni mentorship networks.'
        ]
      }
    ]
  },
  {
    id: 'chapter-7',
    number: '7',
    roman: 'VII',
    title: 'Meetings, Decision-Making & Governance Procedures',
    subtitle: 'Sections 1–17 · Quorums, Voting, Committees & Digital Governance',
    summary:
      'Regulates General Body Meetings (GBMs), Executive Council Meetings, Technical Review Meetings, Emergency Meetings, quorum & voting methods, special committees, confidentiality, and digital communications.',
    sections: [
      {
        id: 'sec-7-1',
        number: 'Section 1–5',
        title: 'Types of Constitutional Meetings',
        content: [
          'TEAM PHOENIX operates through four formal meeting tracks: General Body Meetings (GBMs) involving all ranks for broad updates and strategy; Executive Council Meetings for administrative, financial, sponsorship, and disciplinary decisions; Technical Review Meetings led by technical leadership for PDR/CDR/testing clearances; and Emergency Meetings convened by the Chairperson, Vice Chairperson, Secretary, Captain, or Faculty Advisory Board for urgent contingencies.'
        ]
      },
      {
        id: 'sec-7-6',
        number: 'Section 6–14',
        title: 'Quorum, Voting Systems, Resolutions & Special Committees',
        content: [
          'Major decisions require prescribed quorum attendance, majority or consensus approval, formal documentation in Secretary minutes, and ratification compliance. Recognized voting modes include voice vote, show of hands, written ballot, digital voting, and secret ballot (Section 7).',
          'Temporary delegation of authority remains jurisdiction-limited and does not absolve the delegating officer of accountability (Section 12). Section 14 authorizes Technical Review, Sponsorship & Partnership, Disciplinary Review, Competition Management, Documentation & Audit, Recruitment & Induction, Election & Transition, and Safety & Compliance Committees.'
        ]
      },
      {
        id: 'sec-7-15',
        number: 'Section 15–17',
        title: 'Interpretation, Confidentiality & Digital Governance',
        content: [
          'Constitutional interpretation rests with the Student Chairperson, leadership, and Faculty Advisory authorities (Section 15). Unreleased designs, sponsorship agreements, calculations, and financial data remain strictly confidential (Section 16). Only authorized personnel may issue official public statements or manage digital communication platforms (Section 17).'
        ]
      }
    ]
  },
  {
    id: 'chapter-8',
    number: '8',
    roman: 'VIII',
    title: 'Financial Governance & Sponsorship Administration',
    subtitle: 'Sections 1–15 · Treasury, Sponsorships, Procurement & Audits',
    summary:
      'Establishes financial accountability under the Treasurer and Faculty oversight; defines approved funding sources, sponsorship & branding governance, quotation-based procurement, reimbursement rules, conflict-of-interest ethics, and financial handover.',
    sections: [
      {
        id: 'sec-8-1',
        number: 'Section 1–4',
        title: 'Treasury Control, Funding Sources & Budgeting',
        content: [
          'Funds may be sourced via sponsorships, institutional support, grants, technical partnerships, event revenues, approved membership contributions, donations, and industrial collaborations—never from sources compromising integrity or institutional values.',
          'The Treasurer maintains transparent ledgers, annual financial plans, subsystem budgets, and procurement forecasts under Executive Council and Faculty Advisory supervision; no individual member may independently authorize major expenditure.'
        ]
      },
      {
        id: 'sec-8-5',
        number: 'Section 5–11',
        title: 'Sponsorship Branding, Procurement & Audits',
        content: [
          'All corporate sponsorships, MoUs, and vehicle/UAV/RC branding decals require official organizational approval and institutional alignment (Sections 5 & 11). Sponsorship rights must never interfere with engineering independence.',
          'Purchases require valid justification, quotation collection, pre-authorization, and invoice/receipt archival (Sections 6–7). Regular financial audits check inventory, expenditures, and sponsorships against misuse or fraud (Sections 8–10).'
        ]
      },
      {
        id: 'sec-8-12',
        number: 'Section 12–15',
        title: 'Reimbursements, Emergency Spend, Conflicts & Handover',
        content: [
          'Reimbursement claims require original invoices and prior approval—personal or undocumented claims are rejected (Section 12). Emergency financial approval may be granted for urgent failures or competition crises subject to subsequent audit (Section 13).',
          'All financial officers must disclose vendor conflicts of interest (Section 14) and complete formal financial & liability handover at tenure end (Section 15).'
        ]
      }
    ]
  },
  {
    id: 'chapter-9',
    number: '9',
    roman: 'IX',
    title: 'Technical Operations, Projects & Competition Governance',
    subtitle: 'Sections 1–17 · PDR/CDR Reviews, Safety, 10-Stage Lifecycle & IP',
    summary:
      'Governs project initiation, engineering design reviews (PDR/CDR), workshop machinery safety & PPE, electronics/software standards, competition representation, the 10-stage project lifecycle, failure analysis, and collaborative IP ownership.',
    sections: [
      {
        id: 'sec-9-1',
        number: 'Section 1–6',
        title: 'Project Initiation, Design & Workshop Authorization',
        content: [
          'All major projects require feasibility assessment, resource/budget planning, proposal review, and official authorization prior to utilizing resources or seeking sponsorship.',
          'No design proceeds to fabrication without technical review and verification. Only trained and authorized members may operate machining, welding, high-power electronics, battery packs, or UAV flight hardware (Section 5–6).'
        ]
      },
      {
        id: 'sec-9-7',
        number: 'Section 7–14',
        title: 'PDR/CDR Review Gateways, Quality Assurance & Safety PPE',
        content: [
          'TEAM PHOENIX enforces a formal Engineering Review & Approval Framework (Section 11) encompassing Preliminary Design Review (PDR), Critical Design Review (CDR), subsystem verification, manufacturing clearance, integration review, testing authorization, and final validation.',
          'Mandatory safety gear includes safety goggles, gloves, helmets, protective footwear, fire extinguishers, battery containment systems, and first-aid kits (Section 14). Components failing tolerance or safety checks are rejected or redesigned (Section 13).'
        ]
      },
      {
        id: 'sec-9-15',
        number: 'Section 15–17',
        title: 'Ten-Stage Project Lifecycle, Failure Review & IP Ownership',
        content: [
          'Failure analysis and incident reviews apply objectively to UAV crashes, structural failures, software faults, and testing mishaps—never concealed (Section 16). Collaborative CAD models, software, designs, and reports developed with organizational resources form collective TEAM PHOENIX assets subject to institutional IP policy (Section 17).'
        ],
        subsections: [
          {
            letter: 'L',
            title: 'Official 10-Stage Project Lifecycle (Chapter IX, Sec 15)',
            items: [
              'Stages 1–5: Concept Development -> Feasibility & Research -> Engineering Design -> Simulation & Analysis -> Fabrication & Manufacturing.',
              'Stages 6–10: System Integration -> Testing & Validation -> Optimization & Refinement -> Competition Deployment -> Documentation & Continuity Preservation.'
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'chapter-10',
    number: '10',
    roman: 'X',
    title: 'Elections, Appointments & Leadership Transition',
    subtitle: 'Sections 1–15 · Oath of Office, Ethics Council & Succession',
    summary:
      'Establishes fair electoral and appointment standards, mandatory transition handovers, the Team Phoenix Constitutional & Ethics Council, the Official Oath of Office, performance evaluations, impeachment rules, and Votes of Confidence/No Confidence.',
    sections: [
      {
        id: 'sec-10-1',
        number: 'Section 1–8',
        title: 'Merit Eligibility, Elections, Terms & Handover',
        content: [
          'Leadership authority derives strictly from recognized elections or appointments (annual, semester, or project-cycle terms) under Faculty Advisory oversight; indefinite tenure without formal re-approval is prohibited (Section 6).',
          'Before vacating office, outgoing leaders must complete formal handover of documentation, finances, subsystem status, and sponsorship commitments (Section 7).'
        ]
      },
      {
        id: 'sec-10-9',
        number: 'Section 9–11',
        title: 'Constitutional & Ethics Council and Official Oath of Office',
        content: [
          'Section 9 establishes the TEAM PHOENIX CONSTITUTIONAL & ETHICS COUNCIL as the highest internal review and constitutional oversight body adjudicating governance disputes, electoral appeals, ethical concerns, and Charter interpretations.',
          'Section 11 Official Leadership Oath: "I hereby affirm my commitment to uphold the Charter, principles, integrity, and engineering vision of TEAM PHOENIX. I shall perform my duties with responsibility, professionalism, fairness, technical discipline, and dedication towards the advancement, continuity, and dignity of the organization."'
        ]
      },
      {
        id: 'sec-10-12',
        number: 'Section 12–15',
        title: 'Leadership Review, Impeachment & Vote of Confidence / No Confidence',
        content: [
          'Officers undergo periodic performance reviews (Section 12) and must actively mentor successors through shadow leadership programs (Section 14).',
          'Severe misconduct, financial dishonesty, or deliberate Charter violations may invoke impeachment before the Constitutional & Ethics Council with right of response (Section 13) or a Vote of Confidence / No Confidence—which must never serve as a political weapon or personal rivalry (Section 15).'
        ]
      }
    ]
  },
  {
    id: 'chapter-11',
    number: '11',
    roman: 'XI',
    title: 'Discipline, Ethics & Organizational Conduct',
    subtitle: 'Sections 1–18 · Engineering Integrity, Safety & Whistleblower Protection',
    summary:
      'Codifies standards of professional behavior, zero-tolerance scientific integrity (no fabricated data or plagiarism), anti-harassment rules, cyber ethics, substance bans, whistleblower protection against retaliation, mediation, and proportionate corrective rehabilitation.',
    sections: [
      {
        id: 'sec-11-1',
        number: 'Section 1–4',
        title: 'Professional Conduct, Engineering Integrity & Anti-Harassment',
        content: [
          'No individual may falsify engineering data, manipulate test results, conceal technical failure, plagiarize engineering work, or compromise safety (Section 3).',
          'Zero tolerance applies to harassment, bullying, discrimination, or abuse across any department, year, gender, language, or role (Section 4).'
        ]
      },
      {
        id: 'sec-11-5',
        number: 'Section 5–14',
        title: 'Violations, Defence Rights, Cyber Ethics & Zero Intoxication',
        content: [
          'Disciplinary measures range from warnings, corrective retraining, probation, and suspension of access to removal or expulsion—always proportionate, appealable, and guaranteeing a fair hearing (Sections 6–8).',
          'Members must safeguard digital repositories, CAD archives, and restricted technical/sponsor data (Sections 11 & 13). Operating workshop machinery, UAVs, or vehicles under intoxication or unsafe negligence is strictly prohibited (Sections 12 & 14).'
        ]
      },
      {
        id: 'sec-11-15',
        number: 'Section 15–18',
        title: 'Whistleblower Protection, Mediation & Anti-Retaliation',
        content: [
          'Individuals reporting misconduct, safety hazards, or financial irregularities in good faith receive strict confidentiality and protection against retaliation, suppression, or unfair targeting (Sections 15 & 18). Section 16 promotes constructive mediation before punitive escalation.'
        ]
      }
    ]
  },
  {
    id: 'chapter-12',
    number: '12',
    roman: 'XII',
    title: 'Constitutional Authority, Amendments & Interpretation',
    subtitle: 'Sections 1–17 · Supremacy, Severability & Protection Against Dissolution',
    summary:
      'Establishes the Charter as the supreme governing framework subject to Mepco Schlenk Engineering College and SAEINDIA regulations; defines amendment processes, severability, archival preservation, English authoritative text, and institutional protection against dissolution.',
    sections: [
      {
        id: 'sec-12-1',
        number: 'Section 1–5',
        title: 'Constitutional Supremacy, Amendments & Extraordinary Provisions',
        content: [
          'All governance systems, offices, technical operations, and finances derive legitimacy from this Charter across workshops, laboratories, competitions, official travel, and digital platforms.',
          'Amendments may be proposed by leadership, divisions, or review bodies and require Constitutional & Ethics Council review, quorum approval, and Faculty Advisory consultation without contradicting foundational principles (Section 4).'
        ]
      },
      {
        id: 'sec-12-6',
        number: 'Section 6–12',
        title: 'Severability, Institutional Primacy & Authoritative Text',
        content: [
          'Invalidity of a single provision does not invalidate the remaining Charter (Section 8). Wherever conflict arises between the Charter and institutional regulations of Mepco Schlenk Engineering College or SAEINDIA, superior institutional and legal authority prevails (Section 9).',
          'English is the official authoritative constitutional language of TEAM PHOENIX (Section 12), preserved across physical and authenticated digital repositories (Section 11).'
        ]
      },
      {
        id: 'sec-12-13',
        number: 'Section 13–17',
        title: 'Constitutional Authentication & Protection Against Dissolution',
        content: [
          'No individual or temporary body may arbitrarily dissolve or fragment TEAM PHOENIX; formal merger or termination requires extraordinary constitutional review, governance approval, and Faculty Advisory consultation (Section 16).'
        ]
      }
    ]
  },
  {
    id: 'chapter-13',
    number: '13',
    roman: 'XIII',
    title: 'Ratification, Adoption & Commencement',
    subtitle: 'Sections 1–6 & Appendices · Founding Declaration',
    summary:
      'Formally adopts and commences the TEAM PHOENIX Official Charter V1.0 across all offices, divisions, and members; establishes appendices and schedules, commitment to future generations, and the closing declaration.',
    sections: [
      {
        id: 'sec-13-1',
        number: 'Section 1–4',
        title: 'Formal Adoption, Commencement & Binding Nature',
        content: [
          'Upon formal ratification under institutional and governance procedures, this Charter enters constitutional force across all members, Office Bearers, Executive Council members, Captains, Vice Captains, Technical Leads, and committees of TEAM PHOENIX under the SAEINDIA Collegiate Club of Mepco Schlenk Engineering College.',
          'Section 4 Founding Declaration affirms that TEAM PHOENIX stands as the official engineering, innovation, and competitive technical organization—built upon the belief that engineering excellence is achieved through execution.'
        ]
      },
      {
        id: 'sec-13-5',
        number: 'Section 5–6',
        title: 'Continuity Across Generations & Closing Declaration',
        content: [
          'Every generation of student engineers shall mentor successors, advance the engineering ecosystem, and leave behind knowledge and systems for future batches to build upon.',
          'Closing Declaration: "May TEAM PHOENIX continuously rise through innovation, resilience, engineering excellence, technical integrity, collaborative leadership, and the collective ambition of its members. TEAM PHOENIX — Rebuild. Reinvent. Rise."'
        ]
      }
    ]
  }
];
