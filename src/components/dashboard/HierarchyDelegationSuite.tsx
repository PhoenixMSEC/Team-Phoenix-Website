import React, { useState } from 'react';
import { 
  Layers, 
  GitBranch, 
  UserPlus, 
  CheckSquare, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  Calendar, 
  FileText, 
  Send, 
  Search, 
  Filter, 
  ChevronRight, 
  ChevronDown, 
  Plus, 
  User, 
  ShieldCheck, 
  Building, 
  Award, 
  Sparkles, 
  ArrowUpRight, 
  RefreshCw, 
  AlertCircle,
  HelpCircle,
  TrendingUp,
  Cpu,
  X
} from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';
import { 
  OrgPosition, 
  DelegatedTask, 
  ProgressReport, 
  TaskStatus, 
  TaskPriority, 
  ReportCategory, 
  AppointmentType,
  OrganisationalIntervention
} from '../../types/governance';
import { 
  loadPersistentDatabase, 
  createSubordinatePositionInDb, 
  assignUserToPositionInDb, 
  delegateTaskInDb, 
  updateTaskStatusInDb, 
  submitProgressReportInDb, 
  reviewProgressReportInDb, 
  interveneOrganisationInDb,
  PhoenixDatabaseSchema 
} from '../../server/databaseStore';

interface HierarchyDelegationSuiteProps {
  db: PhoenixDatabaseSchema;
  onRefreshDb: () => void;
  currentUser: {
    id: string;
    fullName: string;
    email: string;
    role: string;
    isFaculty: boolean;
  };
  onNavigate?: (path: string) => void;
}

export const HierarchyDelegationSuite: React.FC<HierarchyDelegationSuiteProps> = ({
  db,
  onRefreshDb,
  currentUser,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'delegation' | 'reporting' | 'subordinates' | 'authority-matrix' | 'interventions'>('delegation');

  // Subordinate Position Modal State
  const [isAddPositionModalOpen, setIsAddPositionModalOpen] = useState(false);
  const [posTitle, setPosTitle] = useState('');
  const [posDepartment, setPosDepartment] = useState('Aerospace & Autonomous Division');
  const [posDivision, setPosDivision] = useState<'Aeris' | 'Velocis' | 'Ignis' | 'General'>('Aeris');
  const [posReportsTo, setPosReportsTo] = useState('POS-AERIS-LEAD');
  const [posFunctionalReportsTo, setPosFunctionalReportsTo] = useState('POS-TECH-AFFAIRS');
  const [posApptType, setPosApptType] = useState<AppointmentType>('FUNCTIONAL_COORDINATOR');
  const [posResponsibilities, setPosResponsibilities] = useState('Coordinate daily subassembly schedules and log CAD drawing check-outs.');
  const [posDecisionAuth, setPosDecisionAuth] = useState('Approve raw material issue up to INR 5,000 for local rapid prototyping.');
  const [posAssignedUserId, setPosAssignedUserId] = useState('');

  // Task Delegation Modal State
  const [isDelegateTaskModalOpen, setIsDelegateTaskModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskAssignedToId, setTaskAssignedToId] = useState('');
  const [taskPriority, setTaskPriority] = useState<TaskPriority>('HIGH');
  const [taskDueDate, setTaskDueDate] = useState('2026-12-05');
  const [taskDivision, setTaskDivision] = useState<'Aeris' | 'Velocis' | 'Ignis' | 'General'>('Aeris');
  const [taskProject, setTaskProject] = useState('Project Nexus // Perching UAV');
  const [taskSubtasksInput, setTaskSubtasksInput] = useState('CAD geometry review; FEA stress check; Physical machining setup');

  // Task Filter State
  const [taskFilterStatus, setTaskFilterStatus] = useState<string>('ALL');
  const [taskSearch, setTaskSearch] = useState('');

  // Evidence & Review Modal State
  const [selectedTaskForEvidence, setSelectedTaskForEvidence] = useState<DelegatedTask | null>(null);
  const [evidenceText, setEvidenceText] = useState('');
  const [reviewCommentText, setReviewCommentText] = useState('');
  const [newProgressPercent, setNewProgressPercent] = useState<number>(50);

  // Progress Report Modal State
  const [isSubmitReportModalOpen, setIsSubmitReportModalOpen] = useState(false);
  const [reportTitle, setReportTitle] = useState('');
  const [reportCategory, setReportCategory] = useState<ReportCategory>('WEEKLY_PROGRESS');
  const [reportAccomplishments, setReportAccomplishments] = useState('Completed ANSYS Fluent CFD meshing at 25m/s wind gust.');
  const [reportChallenges, setReportChallenges] = useState('Procurement delay on lightweight carbon pre-preg sheets.');
  const [reportNextMilestones, setReportNextMilestones] = useState('Begin 3D printing of compliant linkage claw prototype.');
  const [reportReviewerSupervisorId, setReportReviewerSupervisorId] = useState('POS-CHAIR');

  // Review Report Modal State
  const [selectedReportForReview, setSelectedReportForReview] = useState<ProgressReport | null>(null);
  const [reportReviewComment, setReportReviewComment] = useState('');

  // Faculty Intervention Modal State
  const [isInterventionModalOpen, setIsInterventionModalOpen] = useState(false);
  const [interventionAction, setInterventionAction] = useState<OrganisationalIntervention['actionType']>('REQUEST_REPORT');
  const [interventionTargetPos, setInterventionTargetPos] = useState('POS-AERIS-LEAD');
  const [interventionReason, setInterventionReason] = useState('Critical national symposium deadline requires expedited weekly milestone audit.');

  // Handle Create Subordinate Position
  const handleCreatePosition = (e: React.FormEvent) => {
    e.preventDefault();
    if (!posTitle.trim()) return;
    soundEngine.playClick();

    const assignedUser = db.users.find(u => u.id === posAssignedUserId);

    createSubordinatePositionInDb({
      title: posTitle,
      department: posDepartment,
      division: posDivision,
      reportsToPositionId: posReportsTo,
      functionalReportsToPositionId: posFunctionalReportsTo || undefined,
      appointmentType: posApptType,
      responsibilities: posResponsibilities.split(';').map(s => s.trim()).filter(Boolean),
      decisionAuthority: posDecisionAuth.split(';').map(s => s.trim()).filter(Boolean),
      delegatedPermissions: ['VIEW_PROJECT_DOCS', 'LOG_MACHINE_HOURS'],
      assignedUserId: assignedUser?.id,
      assignedUserName: assignedUser?.fullName,
      assignedUserEmail: assignedUser?.email,
      assignedUserRoll: assignedUser?.rollNo,
      createdBy: currentUser.fullName
    });

    onRefreshDb();
    setIsAddPositionModalOpen(false);
    setPosTitle('');
  };

  // Handle Delegate Task
  const handleDelegateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim() || !taskAssignedToId) return;
    soundEngine.playClick();

    const targetUser = db.users.find(u => u.id === taskAssignedToId);
    if (!targetUser) return;

    const subtasks = taskSubtasksInput
      .split(';')
      .map((t, idx) => ({ id: `sub-${idx + 1}`, title: t.trim(), completed: false }))
      .filter(s => s.title.length > 0);

    delegateTaskInDb({
      title: taskTitle,
      description: taskDesc,
      assignedByUserId: currentUser.id,
      assignedByUserName: currentUser.fullName,
      assignedByUserRole: currentUser.role,
      assignedToUserId: targetUser.id,
      assignedToUserName: targetUser.fullName,
      assignedToUserRole: targetUser.division ? `${targetUser.division} Cadet Lead` : 'Cadet Engineer',
      responsibleSupervisorId: currentUser.id,
      responsibleSupervisorName: currentUser.fullName,
      department: targetUser.department,
      division: taskDivision,
      relatedProjectOrEvent: taskProject,
      priority: taskPriority,
      startDate: new Date().toISOString().split('T')[0],
      dueDate: taskDueDate,
      status: 'ASSIGNED',
      progressPercent: 0,
      subtasks: subtasks.length > 0 ? subtasks : undefined
    });

    onRefreshDb();
    setIsDelegateTaskModalOpen(false);
    setTaskTitle('');
    setTaskDesc('');
  };

  // Handle Update Task Status
  const handleUpdateTask = (taskId: string, newStatus: TaskStatus) => {
    soundEngine.playClick();
    updateTaskStatusInDb({
      taskId,
      status: newStatus,
      actorName: currentUser.fullName
    });
    onRefreshDb();
  };

  // Handle Submit Evidence
  const handleSubmitEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTaskForEvidence) return;
    soundEngine.playClick();

    updateTaskStatusInDb({
      taskId: selectedTaskForEvidence.id,
      status: 'AWAITING_REVIEW',
      progressPercent: newProgressPercent,
      completionEvidence: evidenceText,
      reviewComments: reviewCommentText || undefined,
      actorName: currentUser.fullName
    });

    setSelectedTaskForEvidence(null);
    setEvidenceText('');
    setReviewCommentText('');
    onRefreshDb();
  };

  // Handle Submit Progress Report
  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle.trim()) return;
    soundEngine.playClick();

    const reviewerPos = db.positions.find(p => p.id === reportReviewerSupervisorId);

    submitProgressReportInDb({
      reportCategory,
      title: reportTitle,
      submittedByUserId: currentUser.id,
      submittedByName: currentUser.fullName,
      submittedByRole: currentUser.role,
      subordinatePositionId: 'POS-CADET-REP',
      reviewerSupervisorId: reportReviewerSupervisorId,
      reviewerSupervisorName: reviewerPos ? reviewerPos.title : 'Central Leadership',
      department: 'Mechanical Engineering / Aerospace Division',
      division: 'Aeris',
      keyAccomplishments: reportAccomplishments.split(';').map(s => s.trim()).filter(Boolean),
      challengesAndBlockers: reportChallenges ? reportChallenges.split(';').map(s => s.trim()).filter(Boolean) : undefined,
      nextMilestones: reportNextMilestones.split(';').map(s => s.trim()).filter(Boolean),
      status: 'SUBMITTED'
    });

    setIsSubmitReportModalOpen(false);
    setReportTitle('');
    onRefreshDb();
  };

  // Handle Supervisor Review of Progress Report
  const handleReviewReport = (status: ProgressReport['status']) => {
    if (!selectedReportForReview) return;
    soundEngine.playClick();

    reviewProgressReportInDb({
      reportId: selectedReportForReview.id,
      status,
      supervisorComments: reportReviewComment || 'Reviewed and validated in according to engineering guidelines.',
      actorName: currentUser.fullName
    });

    setSelectedReportForReview(null);
    setReportReviewComment('');
    onRefreshDb();
  };

  // Handle Faculty Intervention
  const handleIntervention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!interventionReason.trim()) return;
    soundEngine.playClick();

    interveneOrganisationInDb({
      initiatingAuthorityId: currentUser.id,
      initiatingAuthorityName: currentUser.fullName,
      actionType: interventionAction,
      targetPositionId: interventionTargetPos,
      reason: interventionReason,
      affectedUsers: [interventionTargetPos]
    });

    setIsInterventionModalOpen(false);
    setInterventionReason('');
    onRefreshDb();
  };

  // Filter Tasks
  const filteredTasks = (db.delegatedTasks || []).filter(task => {
    if (taskFilterStatus !== 'ALL' && task.status !== taskFilterStatus) return false;
    if (taskSearch.trim()) {
      const q = taskSearch.toLowerCase();
      const matchTitle = task.title.toLowerCase().includes(q);
      const matchAssignee = task.assignedToUserName.toLowerCase().includes(q);
      const matchProject = (task.relatedProjectOrEvent || '').toLowerCase().includes(q);
      if (!matchTitle && !matchAssignee && !matchProject) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 text-left">
      {/* Top Banner / Breadcrumb Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 border border-amber-500/30 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
            <Layers className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>DIGITAL ORGANISATIONAL ENGINE &bull; ACCOUNTABILITY &amp; DELEGATION</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-white font-['Space_Grotesk'] tracking-tight">
            ORGANISATIONAL HIERARCHY &amp; SUBORDINATE MANAGEMENT
          </h3>
          <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
            Multi-tier delegation engine connecting Faculty Oversight, Executive Council, Secretariat, Division Leads, and Subordinate Coordinators with strict separation of duties.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onNavigate && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onNavigate('/org-chart');
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-mono font-bold border border-cyan-500/50 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Visual Org Tree</span>
              <ArrowUpRight className="w-3 h-3 text-cyan-400" />
            </button>
          )}

          <button
            onClick={() => {
              soundEngine.playClick();
              setIsDelegateTaskModalOpen(true);
            }}
            className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-amber-500 hover:bg-amber-400 text-black transition-all flex items-center gap-1.5 cursor-pointer shadow-lg shadow-amber-950/40"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Delegate New Task</span>
          </button>

          {(currentUser.isFaculty || currentUser.role.includes('CHAIR')) && (
            <button
              onClick={() => {
                soundEngine.playClick();
                setIsAddPositionModalOpen(true);
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-mono font-bold border border-neutral-700 bg-neutral-900 hover:border-amber-500/40 text-neutral-200 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5 text-amber-400" />
              <span>Create Subordinate Position</span>
            </button>
          )}

          {currentUser.isFaculty && (
            <button
              onClick={() => {
                soundEngine.playClick();
                setIsInterventionModalOpen(true);
              }}
              className="px-3.5 py-2 rounded-xl text-xs font-mono font-bold border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
              <span>Faculty Intervention</span>
            </button>
          )}
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-800 pb-2">
        {[
          { id: 'delegation', label: 'Delegated Tasks Board', count: db.delegatedTasks?.length || 0, icon: CheckSquare },
          { id: 'reporting', label: 'Upward Progress Reports', count: db.progressReports?.length || 0, icon: FileText },
          { id: 'subordinates', label: 'Active Positions & Subordinates', count: db.positions?.length || 0, icon: Layers },
          { id: 'authority-matrix', label: 'Delegation of Authority Matrix', count: db.authorityMatrix?.length || 0, icon: ShieldCheck },
          { id: 'interventions', label: 'Faculty Interventions Log', count: db.interventions?.length || 0, icon: AlertTriangle },
        ].map(tab => {
          const isSelected = activeTab === tab.id;
          const IconComp = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                soundEngine.playClick();
                setActiveTab(tab.id as any);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
                isSelected 
                  ? 'bg-amber-500 text-black shadow-md shadow-amber-950/40' 
                  : 'bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
              }`}
            >
              <IconComp className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${isSelected ? 'bg-black text-amber-400 font-black' : 'bg-neutral-800 text-neutral-400'}`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* =========================================================================
          TAB 1: DELEGATED TASKS BOARD
          ========================================================================= */}
      {activeTab === 'delegation' && (
        <div className="space-y-4">
          {/* Controls & Filter Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 text-xs font-mono">
            <div className="flex items-center gap-2 flex-1">
              <Search className="w-4 h-4 text-neutral-500 shrink-0" />
              <input
                type="text"
                placeholder="Search tasks by title, assignee, or project..."
                value={taskSearch}
                onChange={e => setTaskSearch(e.target.value)}
                className="w-full bg-transparent border-0 text-white placeholder-neutral-500 focus:outline-none text-xs"
              />
              {taskSearch && (
                <button onClick={() => setTaskSearch('')} className="text-neutral-500 hover:text-white">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
              <Filter className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
              <span className="text-neutral-500">Status:</span>
              {['ALL', 'ASSIGNED', 'IN_PROGRESS', 'AWAITING_REVIEW', 'COMPLETED'].map(status => (
                <button
                  key={status}
                  onClick={() => {
                    soundEngine.playClick();
                    setTaskFilterStatus(status);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${
                    taskFilterStatus === status
                      ? 'bg-amber-500 text-black'
                      : 'bg-neutral-800 text-neutral-400 hover:text-white'
                  }`}
                >
                  {status.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Tasks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTasks.length === 0 ? (
              <div className="col-span-full py-12 text-center text-neutral-500 font-mono text-xs border border-dashed border-neutral-800 rounded-2xl">
                No delegated tasks match the current filter.
              </div>
            ) : (
              filteredTasks.map(task => {
                const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'COMPLETED';
                return (
                  <div 
                    key={task.id}
                    className="p-5 rounded-2xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4 group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-[9.5px] font-mono font-bold bg-neutral-800 text-amber-400 border border-amber-500/20">
                            {task.id}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                            task.priority === 'CRITICAL' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40' :
                            task.priority === 'HIGH' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' :
                            'bg-neutral-800 text-neutral-400'
                          }`}>
                            {task.priority} PRIORITY
                          </span>
                          {task.division && (
                            <span className="px-2 py-0.5 rounded text-[9px] font-mono text-neutral-300 bg-neutral-800">
                              {task.division}
                            </span>
                          )}
                        </div>

                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 ${
                          task.status === 'COMPLETED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' :
                          task.status === 'AWAITING_REVIEW' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40' :
                          task.status === 'IN_PROGRESS' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' :
                          'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                        }`}>
                          <Clock className="w-3 h-3" />
                          {task.status.replace('_', ' ')}
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors font-['Space_Grotesk'] leading-snug">
                        {task.title}
                      </h4>

                      <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">
                        {task.description}
                      </p>

                      {task.relatedProjectOrEvent && (
                        <div className="text-[11px] font-mono text-neutral-400">
                          Target Project: <span className="text-amber-400 font-bold">{task.relatedProjectOrEvent}</span>
                        </div>
                      )}
                    </div>

                    {/* Progress Bar & Subtasks */}
                    <div className="space-y-2 pt-2 border-t border-neutral-800/80">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-neutral-400">Completion Milestone</span>
                        <span className="text-amber-400 font-bold">{task.progressPercent}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-neutral-800 overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-500 ${
                            task.status === 'COMPLETED' ? 'bg-emerald-500' : 'bg-gradient-to-r from-amber-500 to-amber-400'
                          }`}
                          style={{ width: `${task.progressPercent}%` }}
                        />
                      </div>

                      {task.subtasks && task.subtasks.length > 0 && (
                        <div className="space-y-1 pt-1">
                          <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">
                            Subtasks ({task.subtasks.filter(s => s.completed).length}/{task.subtasks.length}):
                          </span>
                          <div className="space-y-0.5">
                            {task.subtasks.slice(0, 3).map(sub => (
                              <div key={sub.id} className="flex items-center gap-2 text-[10.5px] text-neutral-300">
                                <span className={`w-3 h-3 rounded flex items-center justify-center text-[8px] ${sub.completed ? 'bg-emerald-500 text-black font-black' : 'border border-neutral-700 bg-neutral-800'}`}>
                                  {sub.completed && '✓'}
                                </span>
                                <span className={sub.completed ? 'line-through text-neutral-500' : ''}>{sub.title}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Accountability Chain & Actions */}
                    <div className="pt-3 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
                      <div className="space-y-0.5">
                        <div className="text-neutral-400 text-[10.5px]">
                          Delegated to: <strong className="text-white">{task.assignedToUserName}</strong>
                        </div>
                        <div className="text-neutral-500 text-[10px]">
                          Supervisor: {task.responsibleSupervisorName} &bull; Due: <span className={isOverdue ? 'text-rose-400 font-bold' : 'text-neutral-300'}>{task.dueDate}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {task.status !== 'COMPLETED' && (
                          <button
                            onClick={() => {
                              soundEngine.playClick();
                              setSelectedTaskForEvidence(task);
                              setNewProgressPercent(task.progressPercent);
                              setEvidenceText(task.completionEvidence || '');
                              setReviewCommentText(task.reviewComments || '');
                            }}
                            className="px-2.5 py-1 rounded-lg border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-[10.5px] font-bold transition-all"
                          >
                            Update / Evidence
                          </button>
                        )}

                        {task.status === 'ASSIGNED' && (
                          <button
                            onClick={() => handleUpdateTask(task.id, 'IN_PROGRESS')}
                            className="px-2.5 py-1 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black text-[10.5px] font-bold transition-all"
                          >
                            Start
                          </button>
                        )}

                        {task.status === 'AWAITING_REVIEW' && (currentUser.isFaculty || currentUser.fullName === task.responsibleSupervisorName) && (
                          <button
                            onClick={() => handleUpdateTask(task.id, 'COMPLETED')}
                            className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black text-[10.5px] font-bold transition-all"
                          >
                            Approve
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: UPWARD PROGRESS REPORTS
          ========================================================================= */}
      {activeTab === 'reporting' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-neutral-900/60 border border-neutral-800">
            <div>
              <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                Hierarchical Periodic Progress Audits
              </h4>
              <p className="text-xs text-neutral-400 mt-0.5">
                Subordinates submit weekly and milestone reports up the reporting line for supervisory sign-off and Faculty Coordinator archival.
              </p>
            </div>

            <button
              onClick={() => {
                soundEngine.playClick();
                setIsSubmitReportModalOpen(true);
              }}
              className="px-4 py-2 rounded-xl text-xs font-mono font-bold bg-amber-500 hover:bg-amber-400 text-black transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Progress Report</span>
            </button>
          </div>

          <div className="space-y-3">
            {(db.progressReports || []).map(report => (
              <div 
                key={report.id}
                className="p-5 rounded-2xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all space-y-4 text-xs font-mono"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800/80 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-neutral-800 text-amber-400 border border-amber-500/20">
                      {report.id}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[9.5px] font-bold bg-neutral-800 text-neutral-300">
                      {report.reportCategory.replace('_', ' ')}
                    </span>
                    <h5 className="text-sm font-bold text-white font-['Space_Grotesk']">
                      {report.title}
                    </h5>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-neutral-500 text-[11px]">{report.dateSubmitted}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      report.status === 'APPROVED' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' :
                      report.status === 'REVISION_REQUESTED' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' :
                      'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    }`}>
                      {report.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>

                {/* Submitter & Reviewer Meta */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-neutral-400">
                  <div>Author: <strong className="text-white">{report.submittedByName}</strong> ({report.submittedByRole})</div>
                  <div>Assigned Supervisor: <strong className="text-amber-400">{report.reviewerSupervisorName}</strong></div>
                </div>

                {/* Key Accomplishments & Blockers */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-black/40 border border-neutral-800/80 space-y-1.5">
                    <div className="text-[10px] uppercase font-bold text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Accomplishments</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-neutral-300 text-[10.5px]">
                      {report.keyAccomplishments.map((item, idx) => (
                        <li key={idx} className="line-clamp-2">{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 rounded-xl bg-black/40 border border-neutral-800/80 space-y-1.5">
                    <div className="text-[10px] uppercase font-bold text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      <span>Challenges &amp; Risks</span>
                    </div>
                    {report.challengesAndBlockers && report.challengesAndBlockers.length > 0 ? (
                      <ul className="list-disc list-inside space-y-1 text-neutral-300 text-[10.5px]">
                        {report.challengesAndBlockers.map((item, idx) => (
                          <li key={idx} className="line-clamp-2">{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <div className="text-neutral-500 text-[10.5px]">No critical blockers reported.</div>
                    )}
                  </div>

                  <div className="p-3 rounded-xl bg-black/40 border border-neutral-800/80 space-y-1.5">
                    <div className="text-[10px] uppercase font-bold text-cyan-400 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      <span>Next Milestones</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-neutral-300 text-[10.5px]">
                      {report.nextMilestones.map((item, idx) => (
                        <li key={idx} className="line-clamp-2">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Supervisor Feedback Banner */}
                {report.supervisorComments && (
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-neutral-300 text-[11px] space-y-1">
                    <div className="text-amber-400 font-bold uppercase text-[9.5px]">
                      Supervisor Review Notes:
                    </div>
                    <p className="italic">"{report.supervisorComments}"</p>
                    {report.reviewedAt && (
                      <div className="text-neutral-500 text-[9.5px]">Reviewed on {report.reviewedAt}</div>
                    )}
                  </div>
                )}

                {/* Review Action Trigger */}
                {report.status === 'SUBMITTED' && (currentUser.isFaculty || currentUser.fullName === report.reviewerSupervisorName) && (
                  <div className="flex justify-end gap-2 pt-2 border-t border-neutral-800">
                    <button
                      onClick={() => {
                        soundEngine.playClick();
                        setSelectedReportForReview(report);
                      }}
                      className="px-3 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 text-xs font-bold"
                    >
                      Conduct Supervisor Review
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: ACTIVE POSITIONS & SUBORDINATES
          ========================================================================= */}
      {activeTab === 'subordinates' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 text-xs font-mono">
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                Configured Hierarchical Positions ({db.positions?.length || 0})
              </h4>
              <p className="text-neutral-400 text-xs mt-0.5">
                Every office bearer and subordinate coordinator has defined primary and functional reporting relationships.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-bold">
                {db.positions.filter(p => p.status === 'OCCUPIED').length} Occupied
              </span>
              <span className="text-neutral-500">&bull;</span>
              <span className="text-amber-400 font-bold">
                {db.positions.filter(p => p.status === 'VACANT').length} Vacant
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(db.positions || []).map(pos => {
              const supervisor = db.positions.find(p => p.id === pos.reportsToPositionId);
              const functionalSupervisor = pos.functionalReportsToPositionId ? db.positions.find(p => p.id === pos.functionalReportsToPositionId) : null;
              return (
                <div 
                  key={pos.id}
                  className="p-4 rounded-2xl bg-neutral-900/80 border border-neutral-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-neutral-800 text-amber-400 border border-amber-500/20">
                        {pos.id} &bull; LEVEL {pos.level}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold ${
                        pos.status === 'OCCUPIED' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-neutral-800 text-neutral-400'
                      }`}>
                        {pos.status}
                      </span>
                    </div>

                    <h5 className="text-base font-bold text-white font-['Space_Grotesk']">
                      {pos.title}
                    </h5>

                    <div className="text-[11px] text-neutral-400 font-mono">
                      Department: <strong className="text-white">{pos.department}</strong>
                    </div>

                    {/* Holder Info */}
                    <div className="p-2.5 rounded-xl bg-black/40 border border-neutral-800/80 space-y-1 text-[11px] font-mono">
                      <div className="text-neutral-500 text-[10px] uppercase font-bold">Current Holder</div>
                      {pos.assignedUserName ? (
                        <div>
                          <div className="text-white font-bold">{pos.assignedUserName}</div>
                          <div className="text-neutral-400 text-[10px] truncate">{pos.assignedUserEmail}</div>
                        </div>
                      ) : (
                        <div className="text-amber-400 italic">No member currently appointed</div>
                      )}
                    </div>

                    {/* Reporting Lines */}
                    <div className="space-y-1 text-[10px] font-mono text-neutral-400">
                      <div>
                        Reports to: <span className="text-amber-400 font-semibold">{supervisor ? supervisor.title : 'Supreme Faculty Authority'}</span>
                      </div>
                      {functionalSupervisor && (
                        <div>
                          Functional Lead: <span className="text-cyan-400 font-semibold">{functionalSupervisor.title}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-neutral-800 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                    <span>{pos.appointmentType.replace('_', ' ')}</span>
                    <span className="text-neutral-400">Tenure: {pos.tenureStart} to {pos.tenureEnd}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: DELEGATION OF AUTHORITY MATRIX
          ========================================================================= */}
      {activeTab === 'authority-matrix' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 text-xs font-mono">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Constitutional Delegation of Authority &amp; Separation of Duties
            </h4>
            <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
              Enforces institutional checks and balances: no single office bearer holds unchecked power. Financial disbursement, engineering safety certification, and institutional external representation require designated multi-tier approvals.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-neutral-800 bg-neutral-900/80">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-neutral-950 text-neutral-400 uppercase text-[10px] border-b border-neutral-800">
                <tr>
                  <th className="py-3 px-4">Action Domain</th>
                  <th className="py-3 px-4">Responsible Role</th>
                  <th className="py-3 px-4">Review Authority</th>
                  <th className="py-3 px-4">Approval Authority</th>
                  <th className="py-3 px-4">Supreme Veto</th>
                  <th className="py-3 px-4">Separation Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800 text-neutral-300">
                {(db.authorityMatrix || []).map((entry, idx) => (
                  <tr key={idx} className="hover:bg-neutral-800/50 transition-colors">
                    <td className="py-3 px-4 font-bold text-amber-400">{entry.actionDomain}</td>
                    <td className="py-3 px-4 text-white">{entry.responsibleRole}</td>
                    <td className="py-3 px-4 text-neutral-400">{entry.reviewAuthority}</td>
                    <td className="py-3 px-4 text-cyan-300">{entry.approvalAuthority}</td>
                    <td className="py-3 px-4 text-rose-400 font-bold">{entry.vetoAuthority}</td>
                    <td className="py-3 px-4 text-neutral-400 text-[10.5px] leading-tight max-w-xs">{entry.separationOfDutiesRule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 5: FACULTY INTERVENTIONS LOG
          ========================================================================= */}
      {activeTab === 'interventions' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 text-xs font-mono">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Faculty Coordinator Institutional Oversight Log
            </h4>
            <p className="text-neutral-400 text-xs mt-1">
              Immutable audit log of all direct administrative interventions executed by the Faculty Coordinator or Central Leadership.
            </p>
          </div>

          <div className="space-y-2">
            {(db.interventions || []).length === 0 ? (
              <div className="py-10 text-center text-neutral-500 font-mono text-xs">
                No administrative interventions recorded in this academic cycle.
              </div>
            ) : (
              (db.interventions || []).map(int => (
                <div key={int.id} className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs font-mono flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">
                        {int.actionType}
                      </span>
                      <span className="text-neutral-400 text-[11px]">{int.timestamp.split('T')[0]}</span>
                    </div>
                    <div className="text-white font-bold">{int.reason}</div>
                    <div className="text-neutral-500 text-[10px]">
                      Initiated by: <strong className="text-amber-400">{int.initiatingAuthorityName}</strong> &bull; Target: {int.targetPositionId || 'Organisation-wide'}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
          MODALS
          ========================================================================= */}

      {/* MODAL 1: CREATE SUBORDINATE POSITION */}
      {isAddPositionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto font-mono">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-amber-500" />
                <h3 className="text-base font-bold text-white">Create Subordinate Position</h3>
              </div>
              <button onClick={() => setIsAddPositionModalOpen(false)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreatePosition} className="space-y-3 text-xs">
              <div>
                <label className="text-neutral-400 block mb-1">Position Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. UAV Flight Operations Coordinator"
                  value={posTitle}
                  onChange={e => setPosTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 block mb-1">Division</label>
                  <select
                    value={posDivision}
                    onChange={e => setPosDivision(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Aeris">Aeris (Aerospace)</option>
                    <option value="Velocis">Velocis (BAJA Mobility)</option>
                    <option value="Ignis">Ignis (Robotics)</option>
                    <option value="General">General / Secretariat</option>
                  </select>
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1">Appointment Type</label>
                  <select
                    value={posApptType}
                    onChange={e => setPosApptType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="FUNCTIONAL_COORDINATOR">Functional Coordinator</option>
                    <option value="PROJECT_LEAD">Project Lead</option>
                    <option value="TEMPORARY_APPOINTMENT">Temporary Appointment</option>
                    <option value="EVENT_COORDINATOR">Event Coordinator</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 block mb-1">Direct Operational Supervisor *</label>
                  <select
                    value={posReportsTo}
                    onChange={e => setPosReportsTo(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    {db.positions.map(p => (
                      <option key={p.id} value={p.id}>{p.title} ({p.id})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1">Functional Supervisor (Matrix)</label>
                  <select
                    value={posFunctionalReportsTo}
                    onChange={e => setPosFunctionalReportsTo(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="">None (Single Reporting Line)</option>
                    {db.positions.map(p => (
                      <option key={p.id} value={p.id}>{p.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Assign User From Directory</label>
                <select
                  value={posAssignedUserId}
                  onChange={e => setPosAssignedUserId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="">Leave Vacant for Now</option>
                  {db.users.map(u => (
                    <option key={u.id} value={u.id}>{u.fullName} ({u.email} - {u.rollNo || u.department})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Primary Responsibilities (semicolon separated)</label>
                <textarea
                  rows={2}
                  value={posResponsibilities}
                  onChange={e => setPosResponsibilities(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Decision Authority (semicolon separated)</label>
                <input
                  type="text"
                  value={posDecisionAuth}
                  onChange={e => setPosDecisionAuth(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddPositionModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-400"
                >
                  Create Position
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: DELEGATE TASK */}
      {isDelegateTaskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative max-h-[90vh] overflow-y-auto font-mono">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-amber-500" />
                <h3 className="text-base font-bold text-white">Delegate New Task</h3>
              </div>
              <button onClick={() => setIsDelegateTaskModalOpen(false)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleDelegateTask} className="space-y-3 text-xs">
              <div>
                <label className="text-neutral-400 block mb-1">Task Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Execute ANSYS Aerodynamic Cowling Simulation"
                  value={taskTitle}
                  onChange={e => setTaskTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Description &amp; Specifications</label>
                <textarea
                  rows={3}
                  placeholder="Detail the operational deliverable and acceptance criteria..."
                  value={taskDesc}
                  onChange={e => setTaskDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 block mb-1">Assign To Cadet / Lead *</label>
                  <select
                    required
                    value={taskAssignedToId}
                    onChange={e => setTaskAssignedToId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="">Select Assignee</option>
                    {db.users.map(u => (
                      <option key={u.id} value={u.id}>{u.fullName} ({u.email})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={e => setTaskPriority(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 block mb-1">Due Date *</label>
                  <input
                    type="date"
                    required
                    value={taskDueDate}
                    onChange={e => setTaskDueDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1">Division</label>
                  <select
                    value={taskDivision}
                    onChange={e => setTaskDivision(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Aeris">Aeris</option>
                    <option value="Velocis">Velocis</option>
                    <option value="Ignis">Ignis</option>
                    <option value="General">General</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Target Project or Competition</label>
                <input
                  type="text"
                  placeholder="e.g. Project Nexus / SAEINDIA BAJA"
                  value={taskProject}
                  onChange={e => setTaskProject(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Subtasks Checklist (semicolon separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Mesh convergence study; Lift coefficient report; Peer review"
                  value={taskSubtasksInput}
                  onChange={e => setTaskSubtasksInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsDelegateTaskModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-400"
                >
                  Delegate Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: SUBMIT TASK EVIDENCE & REVIEWS */}
      {selectedTaskForEvidence && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative font-mono text-xs">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <div className="text-[10px] text-amber-400 font-bold uppercase">{selectedTaskForEvidence.id}</div>
                <h3 className="text-base font-bold text-white">{selectedTaskForEvidence.title}</h3>
              </div>
              <button onClick={() => setSelectedTaskForEvidence(null)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitEvidence} className="space-y-3">
              <div>
                <label className="text-neutral-400 block mb-1">Progress Percentage: {newProgressPercent}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={newProgressPercent}
                  onChange={e => setNewProgressPercent(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Completion Evidence / Deliverable Link</label>
                <textarea
                  rows={2}
                  placeholder="e.g. CAD files committed to GitHub repo, FEA report PDF submitted in workshop archive..."
                  value={evidenceText}
                  onChange={e => setEvidenceText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Supervisor Review Comments (Optional)</label>
                <input
                  type="text"
                  placeholder="Notes from supervisor on work quality or feedback..."
                  value={reviewCommentText}
                  onChange={e => setReviewCommentText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedTaskForEvidence(null)}
                  className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-400"
                >
                  Submit for Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: SUBMIT PROGRESS REPORT */}
      {isSubmitReportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative font-mono text-xs max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4 text-amber-500" />
                <h3 className="text-base font-bold text-white">Submit Progress Report</h3>
              </div>
              <button onClick={() => setIsSubmitReportModalOpen(false)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitReport} className="space-y-3">
              <div>
                <label className="text-neutral-400 block mb-1">Report Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Week 46: Compliant Claws & Flight Avionics Review"
                  value={reportTitle}
                  onChange={e => setReportTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-400 block mb-1">Category</label>
                  <select
                    value={reportCategory}
                    onChange={e => setReportCategory(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="WEEKLY_PROGRESS">Weekly Progress</option>
                    <option value="TECHNICAL_REVIEW">Technical Review</option>
                    <option value="PROJECT_PROGRESS">Project Progress</option>
                    <option value="MONTHLY_PERFORMANCE">Monthly Performance</option>
                    <option value="RESOURCE_UTILISATION">Resource Utilisation</option>
                  </select>
                </div>

                <div>
                  <label className="text-neutral-400 block mb-1">Reviewing Supervisor *</label>
                  <select
                    value={reportReviewerSupervisorId}
                    onChange={e => setReportReviewerSupervisorId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                  >
                    {db.positions.map(p => (
                      <option key={p.id} value={p.id}>{p.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Key Accomplishments (semicolon separated)</label>
                <textarea
                  rows={2}
                  value={reportAccomplishments}
                  onChange={e => setReportAccomplishments(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Challenges &amp; Blockers (semicolon separated)</label>
                <textarea
                  rows={2}
                  value={reportChallenges}
                  onChange={e => setReportChallenges(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Next Milestones (semicolon separated)</label>
                <textarea
                  rows={2}
                  value={reportNextMilestones}
                  onChange={e => setReportNextMilestones(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsSubmitReportModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold hover:bg-amber-400"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 5: SUPERVISOR REVIEW REPORT */}
      {selectedReportForReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-neutral-950 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative font-mono text-xs">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <div className="text-[10px] text-amber-400 font-bold uppercase">{selectedReportForReview.id} &bull; Supervisor Review</div>
                <h3 className="text-base font-bold text-white">{selectedReportForReview.title}</h3>
              </div>
              <button onClick={() => setSelectedReportForReview(null)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-neutral-400 block mb-1">Supervisor Review Notes / Action Directives</label>
                <textarea
                  rows={3}
                  value={reportReviewComment}
                  onChange={e => setReportReviewComment(e.target.value)}
                  placeholder="Enter feedback, technical critique, or validation notes..."
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => handleReviewReport('REVISION_REQUESTED')}
                  className="px-3.5 py-2 rounded-xl border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-bold"
                >
                  Request Revisions
                </button>
                <button
                  type="button"
                  onClick={() => handleReviewReport('APPROVED')}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-bold hover:bg-emerald-400"
                >
                  Approve Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 6: FACULTY INTERVENTION */}
      {isInterventionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-neutral-950 border border-rose-500/50 rounded-2xl max-w-lg w-full p-6 text-left space-y-4 shadow-2xl relative font-mono text-xs">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-rose-500" />
                <h3 className="text-base font-bold text-white">Faculty Coordinator Intervention</h3>
              </div>
              <button onClick={() => setIsInterventionModalOpen(false)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleIntervention} className="space-y-3">
              <div>
                <label className="text-neutral-400 block mb-1">Intervention Action Type *</label>
                <select
                  value={interventionAction}
                  onChange={e => setInterventionAction(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-rose-500"
                >
                  <option value="REQUEST_REPORT">Request Expedited Status Report</option>
                  <option value="REASSIGN_TASK">Reassign Overdue Task</option>
                  <option value="CHANGE_REPORTING_LINE">Modify Reporting Line / Supervisor</option>
                  <option value="SUSPEND_APPOINTMENT">Suspend Appointment Pending Disciplinary Inquiry</option>
                  <option value="ASSIGN_ACTING_SUPERVISOR">Designate Acting Supervisor</option>
                </select>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Target Position / Unit</label>
                <select
                  value={interventionTargetPos}
                  onChange={e => setInterventionTargetPos(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-rose-500"
                >
                  {db.positions.map(p => (
                    <option key={p.id} value={p.id}>{p.title} ({p.id})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-neutral-400 block mb-1">Official Institutional Justification *</label>
                <textarea
                  rows={3}
                  required
                  value={interventionReason}
                  onChange={e => setInterventionReason(e.target.value)}
                  placeholder="State the institutional grounds for intervening in this operational matter..."
                  className="w-full px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsInterventionModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-rose-500 text-white font-bold hover:bg-rose-400"
                >
                  Execute Intervention
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
