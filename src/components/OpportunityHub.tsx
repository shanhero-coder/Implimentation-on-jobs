import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  EligibilityMatchResult,
  OpportunityCategory,
  OpportunityItem,
  StudentProfile,
} from '../types/opportunity';

export interface MatchedOpportunityEntry {
  opportunity: OpportunityItem;
  match: EligibilityMatchResult;
}

interface OpportunityHubProps {
  profile: StudentProfile;
  entries: MatchedOpportunityEntry[];
  matchFilter: 'eligible' | 'viable' | 'all';
  onChangeMatchFilter: (next: 'eligible' | 'viable' | 'all') => void;
  onOpenAdd: () => void;
  onEdit: (item: OpportunityItem) => void;
  onDelete: (id: string) => void;
}

const CATEGORIES: Array<'All' | OpportunityCategory> = [
  'All',
  'AI & Hackathon',
  'Scholarship',
  'Internship',
  'Competition',
];

export function OpportunityHub({
  profile,
  entries,
  matchFilter,
  onChangeMatchFilter,
  onOpenAdd,
  onEdit,
  onDelete,
}: OpportunityHubProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | OpportunityCategory>('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [expandedCriteriaIds, setExpandedCriteriaIds] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return entries
      .filter(({ opportunity: opp, match }) => {
        if (matchFilter === 'eligible' && match.status !== 'eligible') return false;
        if (matchFilter === 'viable' && match.status === 'ineligible') return false;
        if (categoryFilter !== 'All' && opp.category !== categoryFilter) return false;
        if (
          profile.preferredMode !== 'Any' &&
          matchFilter !== 'all' &&
          opp.mode !== profile.preferredMode
        ) {
          return false;
        }
        if (!q) return true;
        return (
          opp.title.toLowerCase().includes(q) ||
          opp.organizer.toLowerCase().includes(q) ||
          opp.criteria.criteriaSummary.some((c) => c.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        const rank = { eligible: 0, close: 1, ineligible: 2 };
        const diff = rank[a.match.status] - rank[b.match.status];
        if (diff !== 0) return diff;
        return b.match.matchedSkills.length - a.match.matchedSkills.length;
      });
  }, [entries, search, categoryFilter, matchFilter, profile.preferredMode]);

  function toggleCriteriaExpand(id: string) {
    setExpandedCriteriaIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section id="opportunities" className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-6 py-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              {matchFilter === 'eligible'
                ? 'Opportunities You Are Eligible For'
                : matchFilter === 'viable'
                  ? 'Eligible & Almost Eligible Opportunities'
                  : 'All Opportunities & Eligibility Criteria'}
            </h2>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              Showing {filtered.length} of {entries.length} opportunities
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAdd}
            className="inline-flex items-center gap-1.5 self-start rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Opportunity</span>
          </button>
        </div>

        {/* Filters */}
        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
              {[
                { id: 'eligible' as const, label: 'Eligible For Me' },
                { id: 'viable' as const, label: 'Eligible + Almost' },
                { id: 'all' as const, label: 'All Opportunities' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeMatchFilter(opt.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    matchFilter === opt.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title or eligibility..."
              aria-label="Search opportunities"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Opportunity Rows */}
      <div className="divide-y divide-slate-200">
        {filtered.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-700">
              No opportunities match your current profile and filters.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try adjusting your info above, or switch to "All Opportunities" to inspect every requirement.
            </p>
            <button
              type="button"
              onClick={() => {
                onChangeMatchFilter('all');
                setCategoryFilter('All');
                setSearch('');
              }}
              className="mt-4 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              View All Opportunities
            </button>
          </div>
        ) : (
          filtered.map(({ opportunity: opp, match }) => {
            const isExpanded = !!expandedCriteriaIds[opp.id];

            return (
              <article key={opp.id} className="p-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1 space-y-2.5 max-w-3xl">
                    {/* Match Status & Clean Unboxed Metadata */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                      {match.status === 'eligible' && (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            Eligible ({match.passedCount}/{match.totalChecks} rules met)
                          </span>
                        </span>
                      )}
                      {match.status === 'close' && (
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            Almost Eligible ({match.passedCount}/{match.totalChecks} met)
                          </span>
                        </span>
                      )}
                      {match.status === 'ineligible' && (
                        <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            Not Eligible ({match.passedCount}/{match.totalChecks} met)
                          </span>
                        </span>
                      )}

                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <span className="font-medium text-slate-700">{opp.category}</span>
                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <span className="text-slate-600">{opp.mode}</span>
                      <span className="text-slate-300" aria-hidden="true">·</span>
                      <span className="text-slate-600">{opp.fee}</span>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{opp.title}</h3>
                      <div className="mt-0.5 text-xs text-slate-600">
                        {opp.organizer} · {opp.location}
                      </div>
                    </div>

                    {/* Eligibility Criteria */}
                    <div className="pt-1">
                      <div className="text-xs font-semibold text-slate-800">
                        Eligibility Criteria
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-slate-600">
                        {opp.criteria.criteriaSummary.map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-400"
                              aria-hidden="true"
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-x-6 gap-y-1 pt-1 text-xs text-slate-600">
                      <div>
                        <span className="font-medium text-slate-800">Match Note: </span>
                        <span>{match.headlineReason}</span>
                      </div>
                      {match.matchedSkills.length > 0 && (
                        <div>
                          <span className="font-medium text-slate-800">Matching Skills: </span>
                          <span>{match.matchedSkills.join(' · ')}</span>
                        </div>
                      )}
                    </div>

                    {/* Rule-by-Rule Cross-Match Comparison */}
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleCriteriaExpand(opp.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:underline cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Hide Cross-Match Breakdown</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Show Cross-Match Breakdown ({match.totalChecks} rules)</span>
                          </>
                        )}
                      </button>

                      {isExpanded && (
                        <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                          <table className="w-full text-left text-xs">
                            <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                              <tr>
                                <th className="px-3 py-2 font-medium">Criterion</th>
                                <th className="px-3 py-2 font-medium">Required</th>
                                <th className="px-3 py-2 font-medium">Your Info</th>
                                <th className="px-3 py-2 font-medium">Match</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 bg-white">
                              {match.checks.map((chk) => (
                                <tr key={chk.label}>
                                  <td className="px-3 py-2 font-medium text-slate-900">
                                    {chk.label}
                                  </td>
                                  <td className="px-3 py-2 text-slate-600 tabular-nums">
                                    {chk.requiredValue}
                                  </td>
                                  <td className="px-3 py-2 text-slate-800 tabular-nums">
                                    {chk.studentValue}
                                  </td>
                                  <td className="px-3 py-2 whitespace-nowrap">
                                    {chk.passed ? (
                                      <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>Match</span>
                                      </span>
                                    ) : chk.fixable ? (
                                      <span className="inline-flex items-center gap-1 font-medium text-amber-700">
                                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>Adjust</span>
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center gap-1 font-medium text-red-700">
                                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>Mismatch</span>
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Side: Deadline, Prize & Actions */}
                  <div className="flex shrink-0 flex-col gap-3 lg:w-60 lg:items-end lg:text-right">
                    <div>
                      <div className="text-xs font-medium text-slate-500">Deadline</div>
                      <div className="mt-0.5 text-sm font-semibold text-slate-900 tabular-nums">
                        {opp.deadlineDisplay}
                      </div>
                      <div className="mt-1 text-xs text-slate-600 tabular-nums">
                        {opp.prizeOrBenefit}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                      {opp.officialUrl && opp.officialUrl !== 'https://' && (
                        <a
                          href={opp.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                        >
                          <span>Official Page</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => onEdit(opp)}
                        aria-label={`Edit ${opp.title}`}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {!opp.isDefault && (
                        confirmDeleteId === opp.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                onDelete(opp.id);
                                setConfirmDeleteId(null);
                              }}
                              className="rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-red-700 cursor-pointer"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(opp.id)}
                            aria-label={`Delete ${opp.title}`}
                            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
