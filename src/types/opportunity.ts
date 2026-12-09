export type OpportunityCategory =
  | 'AI & Hackathon'
  | 'Scholarship'
  | 'Internship'
  | 'Competition';

export type OpportunityMode = 'Online' | 'Onsite' | 'Hybrid';

export type AcademicLevel =
  | 'Undergraduate'
  | 'Graduate / Postgraduate'
  | 'High School / College';

export type DepartmentGroup =
  | 'CSE / Software / IT'
  | 'Engineering & Tech'
  | 'Science & Math'
  | 'Business & Arts'
  | 'Other';

export type UniversityType =
  | 'UGC-Registered (Bangladesh)'
  | 'Other / International University';

export interface EligibilityCriteria {
  allowedAcademicLevels: AcademicLevel[];
  allowedDepartments: Array<DepartmentGroup | 'All Departments'>;
  universityRequirement: UniversityType | 'Any Accredited University';
  minStudyYear?: number;
  maxStudyYear?: number;
  minCgpa?: number;
  teamSizeMin: number;
  teamSizeMax: number;
  requiresValidStudentId: boolean;
  excludesOrganizersOrJudges: boolean;
  preferredSkills: string[];
  criteriaSummary: string[];
}

export interface StudentProfile {
  fullName: string;
  academicLevel: AcademicLevel;
  studyYear: number;
  department: DepartmentGroup;
  universityType: UniversityType;
  cgpa: number;
  teamSize: number;
  preferredMode: 'Any' | OpportunityMode;
  hasValidStudentId: boolean;
  notOrganizerOrJudge: boolean;
  skills: string[];
}

export interface CriterionCheckResult {
  label: string;
  passed: boolean;
  fixable?: boolean;
  studentValue: string;
  requiredValue: string;
}

export interface EligibilityMatchResult {
  status: 'eligible' | 'close' | 'ineligible';
  passedCount: number;
  totalChecks: number;
  matchedSkills: string[];
  checks: CriterionCheckResult[];
  headlineReason: string;
}

export interface OpportunityItem {
  id: string;
  title: string;
  organizer: string;
  category: OpportunityCategory;
  mode: OpportunityMode;
  location: string;
  deadlineDisplay: string;
  prizeOrBenefit: string;
  fee: string;
  officialUrl: string;
  criteria: EligibilityCriteria;
  isDefault?: boolean;
}
