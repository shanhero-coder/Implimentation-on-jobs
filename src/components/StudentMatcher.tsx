import {
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { AVAILABLE_SKILLS, DEFAULT_STUDENT_PROFILE } from '../data/opportunitiesData';
import {
  AcademicLevel,
  DepartmentGroup,
  OpportunityMode,
  StudentProfile,
  UniversityType,
} from '../types/opportunity';

interface StudentMatcherProps {
  profile: StudentProfile;
  onChangeProfile: (next: StudentProfile) => void;
  matchStats: {
    eligible: number;
    close: number;
    ineligible: number;
    total: number;
  };
  matchFilter: 'eligible' | 'viable' | 'all';
  onChangeMatchFilter: (next: 'eligible' | 'viable' | 'all') => void;
}

const ACADEMIC_LEVELS: AcademicLevel[] = [
  'Undergraduate',
  'Graduate / Postgraduate',
  'High School / College',
];

const DEPARTMENTS: DepartmentGroup[] = [
  'CSE / Software / IT',
  'Engineering & Tech',
  'Science & Math',
  'Business & Arts',
  'Other',
];

const UNIVERSITY_TYPES: UniversityType[] = [
  'UGC-Registered (Bangladesh)',
  'Other / International University',
];

const MODES: Array<'Any' | OpportunityMode> = ['Any', 'Online', 'Onsite', 'Hybrid'];

export function StudentMatcher({
  profile,
  onChangeProfile,
  matchStats,
  matchFilter,
  onChangeMatchFilter,
}: StudentMatcherProps) {
  function updateField<K extends keyof StudentProfile>(
    key: K,
    value: StudentProfile[K]
  ) {
    onChangeProfile({
      ...profile,
      [key]: value,
    });
  }

  function toggleSkill(skill: string) {
    const exists = profile.skills.includes(skill);
    const nextSkills = exists
      ? profile.skills.filter((s) => s !== skill)
      : [...profile.skills, skill];
    updateField('skills', nextSkills);
  }

  return (
    <section id="student-info" className="rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-col gap-3 border-b border-slate-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            Your Information & Eligibility Cross-Match
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Enter your academic and team details below to see which opportunities you qualify for.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onChangeProfile(DEFAULT_STUDENT_PROFILE)}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Info</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Student Information Form */}
        <div className="space-y-5 p-6 lg:col-span-8 lg:border-r lg:border-slate-200">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-slate-700">
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder="e.g. Tasnim Rahman"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Academic Level
              </label>
              <select
                value={profile.academicLevel}
                onChange={(e) =>
                  updateField('academicLevel', e.target.value as AcademicLevel)
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {ACADEMIC_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Study Year (Undergrad)
              </label>
              <select
                value={profile.academicLevel === 'Undergraduate' ? profile.studyYear : 0}
                disabled={profile.academicLevel !== 'Undergraduate'}
                onChange={(e) => updateField('studyYear', Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 disabled:bg-slate-100 disabled:text-slate-500 focus:border-blue-600 focus:outline-none"
              >
                {profile.academicLevel === 'Undergraduate' ? (
                  <>
                    <option value={1}>1st Year</option>
                    <option value={2}>2nd Year</option>
                    <option value={3}>3rd Year</option>
                    <option value={4}>4th / Final Year</option>
                  </>
                ) : (
                  <option value={0}>N/A ({profile.academicLevel})</option>
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Department / Major
              </label>
              <select
                value={profile.department}
                onChange={(e) =>
                  updateField('department', e.target.value as DepartmentGroup)
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                University Type
              </label>
              <select
                value={profile.universityType}
                onChange={(e) =>
                  updateField('universityType', e.target.value as UniversityType)
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {UNIVERSITY_TYPES.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Current CGPA (out of 4.00)
              </label>
              <input
                type="number"
                step="0.05"
                min="0"
                max="4"
                value={profile.cgpa}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  updateField('cgpa', Number.isNaN(val) ? 0 : Math.min(4, Math.max(0, val)));
                }}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Team Size
              </label>
              <select
                value={profile.teamSize}
                onChange={(e) => updateField('teamSize', Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                <option value={1}>Solo (1 member)</option>
                <option value={2}>Team of 2</option>
                <option value={3}>Team of 3</option>
                <option value={4}>Team of 4</option>
                <option value={5}>Team of 5+</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Preferred Mode
              </label>
              <select
                value={profile.preferredMode}
                onChange={(e) =>
                  updateField('preferredMode', e.target.value as 'Any' | OpportunityMode)
                }
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {MODES.map((m) => (
                  <option key={m} value={m}>
                    {m === 'Any' ? 'Any Mode' : m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2">
            <label className="flex items-start gap-2.5 text-sm text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={profile.hasValidStudentId}
                onChange={(e) => updateField('hasValidStudentId', e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              <span>I have a valid university Student ID.</span>
            </label>

            <label className="flex items-start gap-2.5 text-sm text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={profile.notOrganizerOrJudge}
                onChange={(e) => updateField('notOrganizerOrJudge', e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
              />
              <span>I am not an organizer, problem-setter, or judge.</span>
            </label>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <div className="text-xs font-medium text-slate-700">
              Skills & Interests
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {AVAILABLE_SKILLS.map((skill) => {
                const selected = profile.skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    aria-pressed={selected}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'border-blue-700 bg-blue-50 text-blue-800'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Cross-Match Summary */}
        <div className="flex flex-col justify-between bg-slate-50/50 p-6 lg:col-span-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <UserCheck className="h-4 w-4 text-blue-700" aria-hidden="true" />
              <span>
                {profile.fullName.trim()
                  ? `Results for ${profile.fullName.trim()}`
                  : 'Cross-Match Results'}
              </span>
            </div>

            <div className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
              <button
                type="button"
                onClick={() => onChangeMatchFilter('eligible')}
                className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors cursor-pointer ${
                  matchFilter === 'eligible' ? 'bg-emerald-50/60' : 'hover:bg-slate-50'
                }`}
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>Eligible For You</span>
                </span>
                <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {matchStats.eligible}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onChangeMatchFilter('viable')}
                className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors cursor-pointer ${
                  matchFilter === 'viable' ? 'bg-amber-50/60' : 'hover:bg-slate-50'
                }`}
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium text-amber-800">
                  <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  <span>Almost Eligible (Team/ID)</span>
                </span>
                <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {matchStats.close}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onChangeMatchFilter('all')}
                className={`flex w-full items-center justify-between px-4 py-3 text-left transition-colors cursor-pointer ${
                  matchFilter === 'all' ? 'bg-slate-100/70' : 'hover:bg-slate-50'
                }`}
              >
                <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-600">
                  <XCircle className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>Not Eligible</span>
                </span>
                <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums">
                  {matchStats.ineligible}
                </span>
              </button>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-600">
              Click any status row above or use the tabs below to view only the opportunities you qualify for or inspect all {matchStats.total} opportunities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
