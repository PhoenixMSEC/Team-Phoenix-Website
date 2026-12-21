import React from 'react';
import { PilotProfile } from '../../../types/auth';
import { PhoenixDatabaseSchema } from '../../../server/databaseStore';
import { OfficeBearerAdminSuite } from '../../dashboard/OfficeBearerAdminSuite';
import { ExecutiveCouncilConsole } from '../../dashboard/ExecutiveCouncilConsole';
import { FinanceTreasuryConsole } from '../../dashboard/FinanceTreasuryConsole';
import { TechnicalAffairsConsole } from '../../dashboard/TechnicalAffairsConsole';
import { MembershipHumanCapitalConsole } from '../../dashboard/MembershipHumanCapitalConsole';
import { PublicityExternalConsole } from '../../dashboard/PublicityExternalConsole';
import { ProgramReceptionConsole } from '../../dashboard/ProgramReceptionConsole';
import { CadetMemberConsole } from '../../dashboard/CadetMemberConsole';
import { ExternalPartnerConsole } from '../../dashboard/ExternalPartnerConsole';

interface RoleSpecificDashboardControllerProps {
  user: PilotProfile;
  db: PhoenixDatabaseSchema;
  onRefreshDb: () => void;
  onNavigate: (path: string) => void;
}

export const RoleSpecificDashboardController: React.FC<RoleSpecificDashboardControllerProps> = ({
  user,
  db,
  onRefreshDb,
  onNavigate
}) => {
  const isFaculty = user.email === 'jthanik@mepcoeng.ac.in' || user.role.toLowerCase().includes('faculty');
  const roleId = user.officeBearerRoleId || 'internal-member';

  // 1. Level 0: Faculty Coordinator / Staff Advisor
  if (isFaculty || roleId === 'faculty-coordinator') {
    return (
      <OfficeBearerAdminSuite
        db={db}
        onRefreshDb={onRefreshDb}
        currentUserEmail={user.email}
      />
    );
  }

  // 2. Level 1: Central Leadership (Chairperson, Executive Chair, Vice Chairperson)
  if (['chairperson', 'executive-chair', 'vice-chairperson'].includes(roleId)) {
    return (
      <ExecutiveCouncilConsole
        user={user}
        db={db}
        onNavigate={onNavigate}
        onRefreshDb={onRefreshDb}
      />
    );
  }

  // 3. Level 2A: Treasury & Finance (Treasurer, Head of Finance)
  if (['treasurer', 'head-finance'].includes(roleId)) {
    return (
      <FinanceTreasuryConsole
        user={user}
        db={db}
        onRefreshDb={onRefreshDb}
      />
    );
  }

  // 4. Level 2B: Technical Affairs & Chief Captain
  if (roleId === 'head-technical-affairs' || user.role.toLowerCase().includes('captain')) {
    return (
      <TechnicalAffairsConsole
        user={user}
        db={db}
        onRefreshDb={onRefreshDb}
      />
    );
  }

  // 5. Level 2C: Membership & Human Capital
  if (['membership-chair', 'head-human-capital'].includes(roleId)) {
    return (
      <MembershipHumanCapitalConsole
        user={user}
        db={db}
      />
    );
  }

  // 6. Level 2D: Publicity & External Relations
  if (['publicity-chair', 'head-external-relations'].includes(roleId)) {
    return (
      <PublicityExternalConsole
        user={user}
        db={db}
      />
    );
  }

  // 7. Level 2E: Program, Reception & Operations
  if (['program-chair', 'reception-chair', 'head-operations', 'head-resource-management'].includes(roleId)) {
    return (
      <ProgramReceptionConsole
        user={user}
        db={db}
      />
    );
  }

  // 8. Level 6: External Participant
  if (user.userTier === 'external' || (roleId as string) === 'external-participant') {
    return (
      <ExternalPartnerConsole
        user={user}
        db={db}
        onOpenProspectus={() => onNavigate('/partnerships')}
        onNavigate={onNavigate}
      />
    );
  }

  // 9. Default: Collegiate Internal Cadet Console
  return (
    <CadetMemberConsole
      user={user}
      db={db}
      onRefreshDb={onRefreshDb}
      onNavigate={onNavigate}
    />
  );
};
