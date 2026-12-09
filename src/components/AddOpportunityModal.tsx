import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { AVAILABLE_SKILLS } from '../data/opportunitiesData';
import {
  AcademicLevel,
  DepartmentGroup,
  OpportunityCategory,
  OpportunityItem,
  OpportunityMode,
  UniversityType,
} from '../types/opportunity';

interface AddOpportunityModalProps {
  isOpen: boolean;
  editingItem: OpportunityItem | null;
  onClose: () => void;
  onSave: (data: Omit<OpportunityItem, 'id' | 'isDefault'>) => void;
}

const CATEGORIES: OpportunityCategory[] = [
  'AI & Hackathon',
  'Scholarship',
  'Internship',
  'Competition',
];

const MODES: OpportunityMode[] = ['Online', 'Onsite', 'Hybrid'];

const ACADEMIC_LEVELS: AcademicLevel[] = [
  'Undergraduate',
  'Graduate / Postgraduate',
  'High School / College',
];

const DEPARTMENTS: Array<DepartmentGroup | 'All Departments'> = [
  'All Departments',
  'CSE / Software / IT',
  'Engineering & Tech',
  'Science & Math',
  'Business & Arts',
];

export function AddOpportunityModal({
  isOpen,
  editingItem,
  onClose,
  onSave,
}: AddOpportunityModalProps) {
  const [title, setTitle] = useState('');
  const [organizer, setOrganizer] = useState('');
  const [category, setCategory] = useState<OpportunityCategory>('AI & Hackathon');
  const [mode, setMode] = useState<OpportunityMode>('Online');
  const [location, setLocation] = useState('');
  const [deadlineDisplay, setDeadlineDisplay] = useState('');
  const [prizeOrBenefit, setPrizeOrBenefit] = useState('');
  const [fee, setFee] = useState('Free');
  const [officialUrl, setOfficialUrl] = useState('');

  const [allowedLevels, setAllowedLevels] = useState<AcademicLevel[]>(['Undergraduate']);
  const [allowedDept, setAllowedDept] = useState<DepartmentGroup | 'All Departments'>(
    'All Departments'
  );
  const [universityReq, setUniversityReq] = useState<
    UniversityType | 'Any Accredited University'
  >('Any Accredited University');
  const [minStudyYear, setMinStudyYear] = useState(1);
  const [maxStudyYear, setMaxStudyYear] = useState(4);
  const [minCgpa, setMinCgpa] = useState(0);
  const [teamSizeMin, setTeamSizeMin] = useState(1);
  const [teamSizeMax, setTeamSizeMax] = useState(4);
  const [requiresValidStudentId, setRequiresValidStudentId] = useState(true);
  const [preferredSkills, setPreferredSkills] = useState<string[]>(['AI / ML']);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (editingItem) {
      setTitle(editingItem.title);
      setOrganizer(editingItem.organizer);
      setCategory(editingItem.category);
      setMode(editingItem.mode);
      setLocation(editingItem.location);
      setDeadlineDisplay(editingItem.deadlineDisplay);
      setPrizeOrBenefit(editingItem.prizeOrBenefit);
      setFee(editingItem.fee);
      setOfficialUrl(editingItem.officialUrl);

      setAllowedLevels(editingItem.criteria.allowedAcademicLevels);
      setAllowedDept(editingItem.criteria.allowedDepartments[0] ?? 'All Departments');
      setUniversityReq(editingItem.criteria.universityRequirement);
      setMinStudyYear(editingItem.criteria.minStudyYear ?? 1);
      setMaxStudyYear(editingItem.criteria.maxStudyYear ?? 4);
      setMinCgpa(editingItem.criteria.minCgpa ?? 0);
      setTeamSizeMin(editingItem.criteria.teamSizeMin);
      setTeamSizeMax(editingItem.criteria.teamSizeMax);
      setRequiresValidStudentId(editingItem.criteria.requiresValidStudentId);
      setPreferredSkills(editingItem.criteria.preferredSkills);
    } else {
      setTitle('');
      setOrganizer('');
      setCategory('AI & Hackathon');
      setMode('Online');
      setLocation('Online / Campus');
      setDeadlineDisplay('25 Dec 2026');
      setPrizeOrBenefit('');
      setFee('Free');
      setOfficialUrl('');

      setAllowedLevels(['Undergraduate']);
      setAllowedDept('All Departments');
      setUniversityReq('Any Accredited University');
      setMinStudyYear(1);
      setMaxStudyYear(4);
      setMinCgpa(0);
      setTeamSizeMin(1);
      setTeamSizeMax(4);
      setRequiresValidStudentId(true);
      setPreferredSkills(['AI / ML']);
    }
  }, [isOpen, editingItem]);

  if (!isOpen) return null;

  function toggleLevel(lvl: AcademicLevel) {
    setAllowedLevels((prev) =>
      prev.includes(lvl) ? prev.filter((item) => item !== lvl) : [...prev, lvl]
    );
  }

  function toggleSkill(skill: string) {
    setPreferredSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !organizer.trim()) {
      setError('Please enter an opportunity title and organizer.');
      return;
    }
    if (allowedLevels.length === 0) {
      setError('Select at least one eligible academic level.');
      return;
    }
    if (teamSizeMin > teamSizeMax) {
      setError('Minimum team size cannot exceed maximum team size.');
      return;
    }

    const teamLabel =
      teamSizeMin === teamSizeMax
        ? teamSizeMin === 1
          ? 'Solo (1 member)'
          : `Exact ${teamSizeMin} members`
        : `${teamSizeMin}–${teamSizeMax} members`;

    const criteriaSummary = [
      `Academic level: ${allowedLevels.join(' or ')}`,
      ...(allowedLevels.includes('Undergraduate')
        ? [`Undergrad study year: Year ${minStudyYear}–${maxStudyYear}`]
        : []),
      `Department: ${allowedDept}`,
      `University: ${universityReq}`,
      ...(minCgpa > 0 ? [`Minimum CGPA: ${minCgpa.toFixed(2)} / 4.00`] : ['No minimum CGPA']),
      `Team size: ${teamLabel}`,
      ...(requiresValidStudentId ? ['Valid official Student ID required'] : []),
    ];

    onSave({
      title: title.trim(),
      organizer: organizer.trim(),
      category,
      mode,
      location: location.trim() || mode,
      deadlineDisplay: deadlineDisplay.trim() || 'Open',
      prizeOrBenefit: prizeOrBenefit.trim() || 'Certificate / Stipend',
      fee: fee.trim() || 'Free',
      officialUrl: officialUrl.trim(),
      criteria: {
        allowedAcademicLevels: allowedLevels,
        allowedDepartments: [allowedDept],
        universityRequirement: universityReq,
        minStudyYear: allowedLevels.includes('Undergraduate') ? minStudyYear : undefined,
        maxStudyYear: allowedLevels.includes('Undergraduate') ? maxStudyYear : undefined,
        minCgpa,
        teamSizeMin,
        teamSizeMax,
        requiresValidStudentId,
        excludesOrganizersOrJudges: false,
        preferredSkills,
        criteriaSummary,
      },
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="opportunity-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h3 id="opportunity-modal-title" className="text-lg font-semibold text-slate-900">
              {editingItem ? 'Edit Opportunity & Criteria' : 'Add Opportunity & Eligibility Rules'}
            </h3>
            <p className="text-xs text-slate-500">
              Saved locally in your browser and cross-matched with student info.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700">
                Opportunity Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. National AI Hackathon / Research Grant"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Organizer *
              </label>
              <input
                type="text"
                required
                value={organizer}
                onChange={(e) => setOrganizer(e.target.value)}
                placeholder="e.g. Dept. of CSE, BUET"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Deadline
              </label>
              <input
                type="text"
                value={deadlineDisplay}
                onChange={(e) => setDeadlineDisplay(e.target.value)}
                placeholder="e.g. 25 Dec 2026"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as OpportunityCategory)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">Mode</label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as OpportunityMode)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                {MODES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Dhaka / Online"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Prize / Stipend
              </label>
              <input
                type="text"
                value={prizeOrBenefit}
                onChange={(e) => setPrizeOrBenefit(e.target.value)}
                placeholder="e.g. BDT 50,000"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">Fee</label>
              <input
                type="text"
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                placeholder="e.g. Free"
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700">
                Official URL (Optional)
              </label>
              <input
                type="url"
                value={officialUrl}
                onChange={(e) => setOfficialUrl(e.target.value)}
                placeholder="https://..."
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Structured Eligibility Criteria */}
          <div className="space-y-4 rounded-lg border border-slate-200 bg-slate-50/70 p-4">
            <div className="text-xs font-semibold text-slate-900">
              Eligibility Criteria
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700">
                Allowed Academic Levels *
              </span>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {ACADEMIC_LEVELS.map((lvl) => {
                  const active = allowedLevels.includes(lvl);
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => toggleLevel(lvl)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer ${
                        active
                          ? 'border-blue-700 bg-blue-50 text-blue-800'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Allowed Department
                </label>
                <select
                  value={allowedDept}
                  onChange={(e) =>
                    setAllowedDept(e.target.value as DepartmentGroup | 'All Departments')
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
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
                  University Requirement
                </label>
                <select
                  value={universityReq}
                  onChange={(e) =>
                    setUniversityReq(
                      e.target.value as UniversityType | 'Any Accredited University'
                    )
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  <option value="Any Accredited University">Any Accredited University</option>
                  <option value="UGC-Registered (Bangladesh)">
                    UGC-Registered (Bangladesh)
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Undergrad Study Year Range
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <select
                    value={minStudyYear}
                    onChange={(e) => setMinStudyYear(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-900"
                  >
                    <option value={1}>Year 1</option>
                    <option value={2}>Year 2</option>
                    <option value={3}>Year 3</option>
                    <option value={4}>Year 4</option>
                  </select>
                  <span className="text-xs text-slate-500">to</span>
                  <select
                    value={maxStudyYear}
                    onChange={(e) => setMaxStudyYear(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-900"
                  >
                    <option value={1}>Year 1</option>
                    <option value={2}>Year 2</option>
                    <option value={3}>Year 3</option>
                    <option value={4}>Year 4</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Minimum CGPA (0 = None)
                </label>
                <input
                  type="number"
                  step="0.05"
                  min="0"
                  max="4"
                  value={minCgpa}
                  onChange={(e) => setMinCgpa(parseFloat(e.target.value) || 0)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-900 tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Team Size Min / Max (1 = Solo)
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={teamSizeMin}
                    onChange={(e) => setTeamSizeMin(Math.max(1, Number(e.target.value)))}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-900 tabular-nums"
                  />
                  <span className="text-xs text-slate-500">to</span>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={teamSizeMax}
                    onChange={(e) => setTeamSizeMax(Math.max(1, Number(e.target.value)))}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-900 tabular-nums"
                  />
                </div>
              </div>

              <div className="flex items-end pb-1">
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={requiresValidStudentId}
                    onChange={(e) => setRequiresValidStudentId(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-700"
                  />
                  <span>Requires Valid Student ID</span>
                </label>
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700">
                Relevant Skills
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {AVAILABLE_SKILLS.map((skill) => {
                  const active = preferredSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer ${
                        active
                          ? 'border-blue-700 bg-blue-50 text-blue-800'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 cursor-pointer"
            >
              {editingItem ? 'Save Changes' : 'Add Opportunity'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
