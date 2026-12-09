import {
  CriterionCheckResult,
  EligibilityMatchResult,
  OpportunityItem,
  StudentProfile,
} from '../types/opportunity';

export function matchStudentToOpportunity(
  profile: StudentProfile,
  opportunity: OpportunityItem
): EligibilityMatchResult {
  const { criteria } = opportunity;
  const checks: CriterionCheckResult[] = [];

  // 1. Academic Level
  const levelPassed = criteria.allowedAcademicLevels.includes(profile.academicLevel);
  checks.push({
    label: 'Academic Level',
    passed: levelPassed,
    fixable: false,
    studentValue: profile.academicLevel,
    requiredValue: criteria.allowedAcademicLevels.join(' or '),
  });

  // 2. Study Year (applicable when undergrad year bounds exist)
  if (
    typeof criteria.minStudyYear === 'number' ||
    typeof criteria.maxStudyYear === 'number'
  ) {
    const minY = criteria.minStudyYear ?? 1;
    const maxY = criteria.maxStudyYear ?? 4;
    const isUndergrad = profile.academicLevel === 'Undergraduate';
    const yearPassed =
      !isUndergrad
        ? levelPassed // if postgrad is allowed and selected, year check doesn't block
        : profile.studyYear >= minY && profile.studyYear <= maxY;

    checks.push({
      label: 'Study Year',
      passed: yearPassed,
      fixable: false,
      studentValue: isUndergrad ? `Year ${profile.studyYear}` : profile.academicLevel,
      requiredValue: `Year ${minY}–${maxY}${
        criteria.allowedAcademicLevels.includes('Graduate / Postgraduate')
          ? ' (or Postgrad)'
          : ''
      }`,
    });
  }

  // 3. Department / Major
  const deptPassed =
    criteria.allowedDepartments.includes('All Departments') ||
    criteria.allowedDepartments.includes(profile.department);
  checks.push({
    label: 'Department / Major',
    passed: deptPassed,
    fixable: false,
    studentValue: profile.department,
    requiredValue: criteria.allowedDepartments.join(', '),
  });

  // 4. University Type
  const uniPassed =
    criteria.universityRequirement === 'Any Accredited University' ||
    profile.universityType === criteria.universityRequirement;
  checks.push({
    label: 'University Type',
    passed: uniPassed,
    fixable: false,
    studentValue: profile.universityType,
    requiredValue: criteria.universityRequirement,
  });

  // 5. Minimum CGPA
  if (typeof criteria.minCgpa === 'number' && criteria.minCgpa > 0) {
    const cgpaPassed = profile.cgpa >= criteria.minCgpa;
    checks.push({
      label: 'Minimum CGPA',
      passed: cgpaPassed,
      fixable: false,
      studentValue: profile.cgpa.toFixed(2),
      requiredValue: `>= ${criteria.minCgpa.toFixed(2)}`,
    });
  }

  // 6. Team Size
  const teamPassed =
    profile.teamSize >= criteria.teamSizeMin &&
    profile.teamSize <= criteria.teamSizeMax;
  const requiredTeamLabel =
    criteria.teamSizeMin === criteria.teamSizeMax
      ? criteria.teamSizeMin === 1
        ? 'Solo (1 member)'
        : `Exact ${criteria.teamSizeMin} members`
      : `${criteria.teamSizeMin}–${criteria.teamSizeMax} members`;
  checks.push({
    label: 'Team Size',
    passed: teamPassed,
    fixable: true,
    studentValue:
      profile.teamSize === 1
        ? 'Solo (1)'
        : profile.teamSize >= 5
          ? '5+ members'
          : `${profile.teamSize} members`,
    requiredValue: requiredTeamLabel,
  });

  // 7. Valid Student ID
  if (criteria.requiresValidStudentId) {
    checks.push({
      label: 'Valid Student ID',
      passed: profile.hasValidStudentId,
      fixable: true,
      studentValue: profile.hasValidStudentId ? 'Available' : 'Not confirmed',
      requiredValue: 'Official valid Student ID required',
    });
  }

  // 8. Organizer / Judge Conflict Check
  if (criteria.excludesOrganizersOrJudges) {
    checks.push({
      label: 'Conflict of Interest',
      passed: profile.notOrganizerOrJudge,
      fixable: false,
      studentValue: profile.notOrganizerOrJudge
        ? 'Not an organizer/judge'
        : 'Organizer/judge conflict',
      requiredValue: 'No organizers, problem-setters, or judges',
    });
  }

  const failed = checks.filter((c) => !c.passed);
  const passedCount = checks.length - failed.length;

  let status: EligibilityMatchResult['status'] = 'eligible';
  if (failed.length > 0) {
    status = failed.every((c) => c.fixable) ? 'close' : 'ineligible';
  }

  const matchedSkills = criteria.preferredSkills.filter((skill) =>
    profile.skills.includes(skill)
  );

  let headlineReason = `All ${checks.length} eligibility rules met`;
  if (status === 'close') {
    headlineReason = `${passedCount}/${checks.length} met · Fixable: ${failed
      .map((f) => `${f.label} (${f.requiredValue})`)
      .join(', ')}`;
  } else if (status === 'ineligible') {
    headlineReason = `${passedCount}/${checks.length} met · Ineligible on: ${failed
      .map((f) => f.label)
      .join(', ')}`;
  }

  return {
    status,
    passedCount,
    totalChecks: checks.length,
    matchedSkills,
    checks,
    headlineReason,
  };
}
