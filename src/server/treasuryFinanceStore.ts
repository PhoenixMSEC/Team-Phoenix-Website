/**
 * Collegiate Treasury, Cashflow, Budget & Audit Persistent Store
 * Maintained and updated by the Treasurer and Head of Finance.
 */

export interface TreasuryFinanceData {
  cashInflow: {
    totalInflow: number;
    collegeGrant: number;
    sponsorships: number;
    alumniEndowments: number;
    lastUpdated: string;
  };
  cashOutflow: {
    totalOutflow: number;
    rawMaterials: number;
    cncToolingMachining: number;
    competitionRegistration: number;
    electronicsAvionics: number;
    lastDisbursementDate: string;
  };
  buffer: {
    liquidBalance: number;
    minimumReserveThreshold: number;
    bankName: string;
    accountNumberMasked: string;
    status: 'OPTIMAL' | 'ADEQUATE' | 'CRITICAL_BUFFER';
  };
  budgetPlans: {
    aerisAllocation: number;
    aerisSpent: number;
    velocisAllocation: number;
    velocisSpent: number;
    ignisAllocation: number;
    ignisSpent: number;
    contingencyReserve: number;
  };
  auditPlans: {
    nextAuditDate: string;
    internalAuditor: string;
    auditorRollNo: string;
    reconciledVouchersCount: number;
    pendingDiscrepanciesCount: number;
    complianceStatus: '100% RECONCILED' | 'UNDER_REVIEW' | 'ACTION_REQUIRED';
    lastAuditDate: string;
    institutionalAuditor: string;
  };
  inventorySummary: {
    totalAssetValuation: number;
    activeLabBaysCount: number;
    rawMaterialsInStock: string[];
    criticalAssetsTrackedCount: number;
    checkedOutItemsCount: number;
    partnerContractsCount: number;
  };
  treasuryOfficers: {
    treasurer: {
      name: string;
      role: string;
      rollNo: string;
      email: string;
      phone: string;
      status: string;
    };
    headOfFinance: {
      name: string;
      role: string;
      rollNo: string;
      email: string;
      phone: string;
      status: string;
    };
  };
}

const STORAGE_KEY = 'PHOENIX_TREASURY_FINANCE_INTELLIGENCE_V1';

export const INITIAL_TREASURY_FINANCE_DATA: TreasuryFinanceData = {
  cashInflow: {
    totalInflow: 635000,
    collegeGrant: 350000,
    sponsorships: 235000,
    alumniEndowments: 50000,
    lastUpdated: '2026-11-20'
  },
  cashOutflow: {
    totalOutflow: 210000,
    rawMaterials: 85000,
    cncToolingMachining: 42000,
    competitionRegistration: 45000,
    electronicsAvionics: 38000,
    lastDisbursementDate: '2026-11-18'
  },
  buffer: {
    liquidBalance: 425000,
    minimumReserveThreshold: 150000,
    bankName: 'State Bank of India (Mepco Branch)',
    accountNumberMasked: '•••• •••• 8842',
    status: 'OPTIMAL'
  },
  budgetPlans: {
    aerisAllocation: 145000,
    aerisSpent: 112000,
    velocisAllocation: 320000,
    velocisSpent: 242000,
    ignisAllocation: 170000,
    ignisSpent: 86000,
    contingencyReserve: 50000
  },
  auditPlans: {
    nextAuditDate: '2026-12-15',
    internalAuditor: 'Muthuvelan A (Head of Finance)',
    auditorRollNo: '23BME081',
    reconciledVouchersCount: 38,
    pendingDiscrepanciesCount: 0,
    complianceStatus: '100% RECONCILED',
    lastAuditDate: '2026-10-15',
    institutionalAuditor: 'Dr. J. Thanikachalam (Faculty Coordinator)'
  },
  inventorySummary: {
    totalAssetValuation: 2850000,
    activeLabBaysCount: 4,
    rawMaterialsInStock: [
      '14 Spools Onyx Pro Micro-Carbon Filament',
      '38 Tubes Seamless 4130 Chromoly (1.25" x 0.083")',
      '4 Sets T-Motor U8 II KV100 Heavy Lift Motors',
      '2 Sets Wilwood GP200 Hydraulic Calipers'
    ],
    criticalAssetsTrackedCount: 24,
    checkedOutItemsCount: 3,
    partnerContractsCount: 6
  },
  treasuryOfficers: {
    treasurer: {
      name: 'Kaliyappan K',
      role: 'Treasurer & Chief Financial Officer',
      rollNo: '23BME061',
      email: 'treasurer@mepcoeng.ac.in',
      phone: '+91 94883 12345',
      status: 'ON ACTIVE DUTY'
    },
    headOfFinance: {
      name: 'Muthuvelan A',
      role: 'Head of Finance & Internal Auditor',
      rollNo: '23BME081',
      email: 'head.finance@mepcoeng.ac.in',
      phone: '+91 94432 98765',
      status: 'AUDIT VERIFIED'
    }
  }
};

/**
 * Loads treasury finance intelligence from localStorage with fallback to default
 */
export const loadTreasuryFinanceData = (): TreasuryFinanceData => {
  if (typeof window === 'undefined') return INITIAL_TREASURY_FINANCE_DATA;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...INITIAL_TREASURY_FINANCE_DATA, ...JSON.parse(raw) };
    }
  } catch (err) {
    console.warn('Failed to parse treasury finance data, using default:', err);
  }
  return INITIAL_TREASURY_FINANCE_DATA;
};

/**
 * Saves treasury finance data to localStorage and dispatches a window event
 */
export const saveTreasuryFinanceData = (data: TreasuryFinanceData): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('phoenix-treasury-update', { detail: data }));
  } catch (err) {
    console.error('Failed to save treasury finance data:', err);
  }
};

/**
 * Updates partial treasury finance data
 */
export const updateTreasuryFinanceData = (partial: Partial<TreasuryFinanceData>): TreasuryFinanceData => {
  const current = loadTreasuryFinanceData();
  const updated = { ...current, ...partial };
  saveTreasuryFinanceData(updated);
  return updated;
};
