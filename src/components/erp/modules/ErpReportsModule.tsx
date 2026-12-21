import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Printer, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Rocket, 
  Package, 
  ShieldCheck, 
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { PhoenixDatabaseSchema } from '../../../server/databaseStore';
import { PilotProfile } from '../../../types/auth';
import { soundEngine } from '../../../utils/soundEngine';

interface ErpReportsModuleProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
}

export const ErpReportsModule: React.FC<ErpReportsModuleProps> = ({ user, db }) => {
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const totalUsers = db.users?.length || 52;
  const totalProjects = db.projects?.length || 3;
  const totalAssets = db.assets?.length || 6;
  const assetValuation = db.assets?.reduce((sum, a) => sum + a.acquisitionCost, 0) || 3110000;
  
  const totalIncome = db.ledgerEntries?.filter(l => l.direction === 'INCOME').reduce((acc, l) => acc + l.amountGross, 0) || 845000;
  const totalExpenditure = db.ledgerEntries?.filter(l => l.direction === 'EXPENDITURE').reduce((acc, l) => acc + l.amountGross, 0) || 128200;

  const handleExportCsv = (reportName: string) => {
    soundEngine.playClick();
    let csvContent = "data:text/csv;charset=utf-8,";
    
    if (reportName === 'financial_ledger') {
      csvContent += "Transaction ID,Date,Direction,Category,Amount Gross,Amount Net,Counterparty,Division,Purpose,Status\n";
      db.ledgerEntries?.forEach(l => {
        csvContent += `"${l.id}","${l.date}","${l.direction}","${l.category}",${l.amountGross},${l.amountNet},"${l.counterpartyName}","${l.division}","${l.projectOrEvent}","${l.approvalStatus}"\n`;
      });
    } else if (reportName === 'assets') {
      csvContent += "Asset Code,Name,Category,Model,Location,Status,Acquisition Cost,Vendor\n";
      db.assets?.forEach(a => {
        csvContent += `"${a.assetCode}","${a.name}","${a.category}","${a.model}","${a.location}","${a.status}",${a.acquisitionCost},"${a.vendorName}"\n`;
      });
    } else {
      csvContent += "Roll No,Full Name,Department,Division,Subsystem,Role,Status\n";
      db.users?.forEach(u => {
        csvContent += `"${u.rollNo || ''}","${u.fullName}","${u.department}","${u.division || 'General'}","${u.subsystem || ''}","Cadet","${u.status}"\n`;
      });
    }

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Phoenix_Workspace_${reportName}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadSuccess(reportName);
    setTimeout(() => setDownloadSuccess(null), 3000);
  };

  const handlePrintReport = () => {
    soundEngine.playClick();
    window.print();
  };

  return (
    <div className="space-y-6 text-left font-mono">
      {/* Module Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-neutral-800 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold mb-1">
            <FileText className="w-4 h-4" />
            <span>MODULE J // INSTITUTIONAL AUDIT, REPORTS &amp; ANALYTICS</span>
          </div>
          <h2 className="text-2xl font-black text-white font-['Space_Grotesk']">
            Executive Operations &amp; Statutory Audit Dossier
          </h2>
          <p className="text-xs text-neutral-400 mt-1 font-sans">
            Exportable institutional dossiers for collegiate governance, accreditation audits, and principal advisory reviews.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handlePrintReport}
            className="px-4 py-2 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-cyan-400 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-cyan-400" />
            <span>Print Official Dossier</span>
          </button>
        </div>
      </div>

      {downloadSuccess && (
        <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Exported {downloadSuccess}.csv successfully to browser downloads!</span>
        </div>
      )}

      {/* Summary KPI Dossier */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
          <div className="text-[10px] text-neutral-500 uppercase font-bold">Total Collegiate Cadets</div>
          <div className="text-2xl font-black text-white font-['Space_Grotesk']">{totalUsers}</div>
          <div className="text-[10px] text-cyan-400">Mechanical, EEE, ECE &amp; CSE</div>
        </div>

        <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
          <div className="text-[10px] text-neutral-500 uppercase font-bold">R&amp;D Capital Solvency</div>
          <div className="text-2xl font-black text-emerald-400 font-['Space_Grotesk']">
            ₹{(totalIncome - totalExpenditure).toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-emerald-400">Total Sanctioned: ₹{totalIncome.toLocaleString('en-IN')}</div>
        </div>

        <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
          <div className="text-[10px] text-neutral-500 uppercase font-bold">Workshop Asset Valuation</div>
          <div className="text-2xl font-black text-purple-400 font-['Space_Grotesk']">
            ₹{(assetValuation / 100000).toFixed(2)} Lakhs
          </div>
          <div className="text-[10px] text-neutral-400">{totalAssets} Registered Machines &amp; Tools</div>
        </div>

        <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
          <div className="text-[10px] text-neutral-500 uppercase font-bold">Accreditation Safety Standard</div>
          <div className="text-2xl font-black text-amber-400 font-['Space_Grotesk']">FoS &gt; 1.5x</div>
          <div className="text-[10px] text-amber-300">FEA Certified for BAJA &amp; UAV</div>
        </div>
      </div>

      {/* Report Export Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
              Double-Entry Financial Ledger
            </h3>
          </div>
          <p className="text-xs text-neutral-400 font-sans leading-relaxed">
            Complete transaction register tracking Razorpay gateway credits, GST fees, institutional direct disbursements, and physical receipts.
          </p>
          <button
            onClick={() => handleExportCsv('financial_ledger')}
            className="w-full py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-bold text-emerald-400 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Financial Ledger (.csv)</span>
          </button>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-purple-400" />
            <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
              Equipment &amp; Inventory Register
            </h3>
          </div>
          <p className="text-xs text-neutral-400 font-sans leading-relaxed">
            Detailed asset register covering 3-Axis CNC mill, composite 3D printer, oscilloscopes, engines, and raw materials stock.
          </p>
          <button
            onClick={() => handleExportCsv('assets')}
            className="w-full py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-bold text-purple-400 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Asset Register (.csv)</span>
          </button>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold text-white font-['Space_Grotesk']">
              Member Cadets &amp; SAE Roster
            </h3>
          </div>
          <p className="text-xs text-neutral-400 font-sans leading-relaxed">
            Official roster of active student engineers, departmental affiliations, division assignments, and laboratory clearance statuses.
          </p>
          <button
            onClick={() => handleExportCsv('members_roster')}
            className="w-full py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-bold text-cyan-400 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Member Roster (.csv)</span>
          </button>
        </div>
      </div>

      {/* Division Budget Allocation Table */}
      <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-3">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">
          Division Capstone R&amp;D Capital Expenditure Summary
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-neutral-900 text-neutral-400 text-[10px] uppercase font-mono">
              <tr>
                <th className="p-3">Project Title</th>
                <th className="p-3">Division</th>
                <th className="p-3">Lead Engineer</th>
                <th className="p-3">Allocated Budget</th>
                <th className="p-3">Expenditure to Date</th>
                <th className="p-3">Remaining Balance</th>
                <th className="p-3">Utilization Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800 text-neutral-200">
              {db.projects?.map(proj => {
                const util = Math.round((proj.spentBudget / proj.allocatedBudget) * 100);
                return (
                  <tr key={proj.id} className="hover:bg-neutral-900/40">
                    <td className="p-3 font-bold text-white">{proj.title}</td>
                    <td className="p-3 text-cyan-400">{proj.division}</td>
                    <td className="p-3">{proj.leadResearcher}</td>
                    <td className="p-3">₹{proj.allocatedBudget.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-amber-400 font-bold">₹{proj.spentBudget.toLocaleString('en-IN')}</td>
                    <td className="p-3 text-emerald-400 font-bold">₹{(proj.allocatedBudget - proj.spentBudget).toLocaleString('en-IN')}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-neutral-800 overflow-hidden">
                          <div className="h-full bg-amber-500 rounded-full" style={{ width: `${util}%` }} />
                        </div>
                        <span className="font-mono text-[10px]">{util}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
