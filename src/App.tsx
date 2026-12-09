import { useEffect, useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { AddOpportunityModal } from './components/AddOpportunityModal';
import { MatchedOpportunityEntry, OpportunityHub } from './components/OpportunityHub';
import { StudentMatcher } from './components/StudentMatcher';
import {
  DEFAULT_OPPORTUNITIES,
  DEFAULT_STUDENT_PROFILE,
} from './data/opportunitiesData';
import { OpportunityItem, StudentProfile } from './types/opportunity';
import { matchStudentToOpportunity } from './utils/eligibilityMatcher';

const STORAGE_KEYS = {
  opportunities: 'simple_opp_matcher_opportunities_v1',
  profile: 'simple_opp_matcher_profile_v1',
};

function loadSavedOpportunities(): OpportunityItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.opportunities);
    if (!raw) return DEFAULT_OPPORTUNITIES;
    const parsed = JSON.parse(raw) as OpportunityItem[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_OPPORTUNITIES;
    }
    const valid = parsed.filter((item) => item && item.id && item.criteria);
    return valid.length > 0 ? valid : DEFAULT_OPPORTUNITIES;
  } catch {
    return DEFAULT_OPPORTUNITIES;
  }
}

function loadSavedProfile(): StudentProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.profile);
    if (!raw) return DEFAULT_STUDENT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<StudentProfile>;
    return {
      ...DEFAULT_STUDENT_PROFILE,
      ...parsed,
      skills: Array.isArray(parsed.skills)
        ? parsed.skills
        : DEFAULT_STUDENT_PROFILE.skills,
    };
  } catch {
    return DEFAULT_STUDENT_PROFILE;
  }
}

export default function App() {
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>(
    loadSavedOpportunities
  );
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(
    loadSavedProfile
  );
  const [matchFilter, setMatchFilter] = useState<'eligible' | 'viable' | 'all'>(
    'eligible'
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingOpportunity, setEditingOpportunity] =
    useState<OpportunityItem | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.opportunities,
        JSON.stringify(opportunities)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [opportunities]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.profile,
        JSON.stringify(studentProfile)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [studentProfile]);

  const matchedEntries: MatchedOpportunityEntry[] = useMemo(() => {
    return opportunities.map((opportunity) => ({
      opportunity,
      match: matchStudentToOpportunity(studentProfile, opportunity),
    }));
  }, [opportunities, studentProfile]);

  const matchStats = useMemo(() => {
    let eligible = 0;
    let close = 0;
    let ineligible = 0;
    for (const entry of matchedEntries) {
      if (entry.match.status === 'eligible') eligible += 1;
      else if (entry.match.status === 'close') close += 1;
      else ineligible += 1;
    }
    return {
      eligible,
      close,
      ineligible,
      total: matchedEntries.length,
    };
  }, [matchedEntries]);

  function handleSaveOpportunity(data: Omit<OpportunityItem, 'id' | 'isDefault'>) {
    if (editingOpportunity) {
      setOpportunities((prev) =>
        prev.map((item) =>
          item.id === editingOpportunity.id ? { ...item, ...data } : item
        )
      );
      setEditingOpportunity(null);
      return;
    }

    const newItem: OpportunityItem = {
      ...data,
      id: `opp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      isDefault: false,
    };
    setOpportunities((prev) => [newItem, ...prev]);
  }

  function handleDeleteOpportunity(id: string) {
    setOpportunities((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4 lg:px-8">
          <a
            href="#student-info"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Opportunity Hub
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#student-info"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Your Info
            </a>
            <a
              href="#opportunities"
              onClick={() => setMatchFilter('eligible')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Eligible Matches
            </a>
            <a
              href="#opportunities"
              onClick={() => setMatchFilter('all')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              All Opportunities
            </a>
          </nav>

          <button
            type="button"
            onClick={() => {
              setEditingOpportunity(null);
              setIsModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-medium text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Opportunity</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-8 lg:px-8">
        <StudentMatcher
          profile={studentProfile}
          onChangeProfile={setStudentProfile}
          matchStats={matchStats}
          matchFilter={matchFilter}
          onChangeMatchFilter={setMatchFilter}
        />

        <OpportunityHub
          profile={studentProfile}
          entries={matchedEntries}
          matchFilter={matchFilter}
          onChangeMatchFilter={setMatchFilter}
          onOpenAdd={() => {
            setEditingOpportunity(null);
            setIsModalOpen(true);
          }}
          onEdit={(opp) => {
            setEditingOpportunity(opp);
            setIsModalOpen(true);
          }}
          onDelete={handleDeleteOpportunity}
        />
      </main>

      <AddOpportunityModal
        isOpen={isModalOpen}
        editingItem={editingOpportunity}
        onClose={() => {
          setIsModalOpen(false);
          setEditingOpportunity(null);
        }}
        onSave={handleSaveOpportunity}
      />
    </div>
  );
}
