import React, { useState } from 'react';
import {
  Briefcase,
  Bus,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { evaluateFixedEligibility, SKILL_CATEGORIES } from '../../data/mockData';
import { ProjectListing, WorkArrangement } from '../../types/genzip';

export function PehlaQadamView() {
  const {
    youth,
    projects,
    applications,
    applyToProject,
    withdrawApplication,
    setYouthTab,
  } = useGenZip();

  const [subView, setSubView] = useState<'marketplace' | 'applications'>('marketplace');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [arrangementFilter, setArrangementFilter] = useState<'All' | WorkArrangement>('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [minPayFilter, setMinPayFilter] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectListing | null>(null);

  const myApplications = applications.filter((a) => a.applicantId === youth.id);

  const uniqueLocations = Array.from(
    new Set(projects.map((p) => p.nearHomeArea || p.location))
  );

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.organisationName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
    const matchesArr = arrangementFilter === 'All' || p.arrangement === arrangementFilter;
    const matchesLoc =
      locationFilter === 'All' ||
      (p.nearHomeArea || p.location).toLowerCase().includes(locationFilter.toLowerCase());
    const matchesPay = p.paymentPkr >= minPayFilter;
    return matchesSearch && matchesCat && matchesArr && matchesLoc && matchesPay;
  });

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case 'Completed':
      case 'Accepted':
        return 'bg-[#211936] text-[#F9D84F]';
      case 'Shortlisted':
        return 'bg-[#F9D84F] text-[#211936]';
      case 'Rejected':
        return 'bg-[#F5F2FC] text-[#211936]/60';
      default:
        return 'bg-[#B9A2F4]/40 text-[#211936]';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#211936] to-[#5932D5] p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9D84F] px-3 py-1 text-xs font-bold text-[#211936]">
              Module 2 · Pehla Qadam
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold">
              Your first step into paid work.
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#B9A2F4]">
              Explore verified 2–6 week paid projects (illustrative demo listings). Eligibility is evaluated using fixed, transparent criteria — skill credits, relevant skills, location, and weekly hours (no AI).
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-2.5 text-right ring-1 ring-white/15">
            <div className="text-[11px] text-[#B9A2F4]">Available Credits</div>
            <div className="font-display text-xl font-extrabold text-[#F9D84F]">
              {youth.creditsAvailable} Credits
            </div>
          </div>
        </div>
      </div>

      {/* Marketplace vs Applications Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            onClick={() => setSubView('marketplace')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              subView === 'marketplace'
                ? 'bg-[#5932D5] text-white shadow-sm'
                : 'bg-white text-[#211936] ring-1 ring-[#B9A2F4]/40 hover:bg-[#F5F2FC]'
            }`}
          >
            Explore Projects ({projects.length})
          </button>
          <button
            onClick={() => setSubView('applications')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              subView === 'applications'
                ? 'bg-[#5932D5] text-white shadow-sm'
                : 'bg-white text-[#211936] ring-1 ring-[#B9A2F4]/40 hover:bg-[#F5F2FC]'
            }`}
          >
            My Applications ({myApplications.length})
          </button>
        </div>

        <button
          onClick={() => setYouthTab('safar')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#5932D5] ring-1 ring-[#B9A2F4]/50 hover:bg-[#F5F2FC]"
        >
          <Bus className="h-3.5 w-3.5" />
          Open Safar Transport Filters
        </button>
      </div>

      {subView === 'marketplace' && (
        <div className="space-y-5">
          {/* Search & Filters Card */}
          <div className="space-y-3 rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[240px] flex-1">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5932D5]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by project title or organisation..."
                  className="w-full rounded-xl border border-[#B9A2F4]/50 bg-[#F5F2FC] py-2.5 pl-10 pr-4 text-sm text-[#211936] focus:border-[#5932D5] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(['All', 'Remote', 'Hybrid', 'On-site'] as const).map((arr) => (
                  <button
                    key={arr}
                    onClick={() => setArrangementFilter(arr)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      arrangementFilter === arr
                        ? 'bg-[#5932D5] text-white'
                        : 'bg-[#F5F2FC] text-[#211936] hover:bg-[#B9A2F4]/35'
                    }`}
                  >
                    {arr}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 pt-1 sm:grid-cols-3">
              <label className="block text-xs">
                <span className="font-semibold text-[#211936]/75">Category</span>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#B9A2F4]/50 bg-[#F5F2FC] px-3 py-2 text-xs font-medium text-[#211936]"
                >
                  <option value="All">All Skill Categories</option>
                  {SKILL_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs">
                <span className="font-semibold text-[#211936]/75">Location / Area</span>
                <select
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#B9A2F4]/50 bg-[#F5F2FC] px-3 py-2 text-xs font-medium text-[#211936]"
                >
                  <option value="All">All Karachi & Remote</option>
                  {uniqueLocations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs">
                <span className="flex items-center justify-between font-semibold text-[#211936]/75">
                  <span className="inline-flex items-center gap-1">
                    <SlidersHorizontal className="h-3 w-3 text-[#5932D5]" /> Min Payment
                  </span>
                  <span className="font-bold text-[#5932D5]">
                    PKR {minPayFilter.toLocaleString()}+
                  </span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={18000}
                  step={1000}
                  value={minPayFilter}
                  onChange={(e) => setMinPayFilter(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#5932D5]"
                />
              </label>
            </div>
          </div>

          {/* Project Listings Grid */}
          <div className="grid gap-4 md:grid-cols-2">
            {filteredProjects.map((proj) => {
              const evalRes = evaluateFixedEligibility(proj, youth);
              const existingApp = myApplications.find((a) => a.projectId === proj.id);

              return (
                <div
                  key={proj.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm transition hover:border-[#5932D5]"
                >
                  <div className="space-y-3">
                    {/* Top Row: Org + Payment */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#211936] font-display text-sm font-extrabold text-[#F9D84F]">
                          {proj.organisationInitials}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5932D5]">
                            <span>{proj.organisationName}</span>
                            {proj.verifiedOrg && (
                              <ShieldCheck className="h-3.5 w-3.5 text-[#5932D5]" />
                            )}
                          </div>
                          <h3 className="font-display text-base font-bold text-[#211936]">
                            {proj.title}
                          </h3>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-display text-lg font-extrabold text-[#5932D5]">
                          PKR {proj.paymentPkr.toLocaleString()}
                        </div>
                        <div className="text-[11px] font-medium text-[#211936]/65">
                          {proj.durationWeeks} weeks
                        </div>
                      </div>
                    </div>

                    {/* Metadata Tags */}
                    <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                      <span className="rounded-lg bg-[#F9D84F] px-2.5 py-1 text-[#211936]">
                        {proj.arrangement}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#F5F2FC] px-2.5 py-1 text-[#211936]">
                        <MapPin className="h-3 w-3 text-[#5932D5]" /> {proj.location}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#F5F2FC] px-2.5 py-1 text-[#211936]">
                        <Clock className="h-3 w-3 text-[#5932D5]" /> {proj.workingHoursPerWeek} hrs/wk
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#F5F2FC] px-2.5 py-1 text-[#211936]">
                        <Users className="h-3 w-3 text-[#5932D5]" /> {proj.positionsAvailable} positions
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#F5F2FC] px-2.5 py-1 text-[#211936]">
                        <Calendar className="h-3 w-3 text-[#5932D5]" /> Due {proj.deadline}
                      </span>
                    </div>

                    {/* Required Skills & Credits */}
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F5F2FC] px-3 py-2 text-xs">
                      <div>
                        <span className="font-semibold text-[#211936]/70">Skills: </span>
                        <span className="font-bold text-[#211936]">
                          {proj.requiredSkills.join(', ')}
                        </span>
                      </div>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#5932D5]">
                        Min {proj.requiredSkillCredits} Credits
                      </span>
                    </div>

                    {/* Safar Preview if Office Days > 0 */}
                    {proj.officeDaysTotal > 0 && (
                      <div className="flex items-center justify-between rounded-xl border border-[#B9A2F4]/40 bg-white px-3 py-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#211936]">
                          <Bus className="h-3.5 w-3.5 text-[#5932D5]" />
                          Safar Support ({proj.officeDaysTotal} office days × PKR {proj.safarPerDayPkr})
                        </span>
                        <span className="font-bold text-[#5932D5]">
                          +PKR {(proj.officeDaysTotal * proj.safarPerDayPkr).toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#B9A2F4]/30 pt-3">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold ${
                        evalRes.eligible ? 'text-[#5932D5]' : 'text-[#211936]/60'
                      }`}
                    >
                      {evalRes.eligible ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" /> Eligible (All 4 Rules Met)
                        </>
                      ) : (
                        <>
                          <Lock className="h-4 w-4" /> Check Rule Requirements
                        </>
                      )}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedProject(proj)}
                        className="rounded-xl border border-[#B9A2F4] px-3 py-2 text-xs font-semibold text-[#211936] hover:bg-[#F5F2FC]"
                      >
                        Details
                      </button>

                      {existingApp ? (
                        <span
                          className={`rounded-xl px-3 py-2 text-xs font-bold ${getStatusBadgeStyle(
                            existingApp.status
                          )}`}
                        >
                          {existingApp.status}
                        </span>
                      ) : (
                        <button
                          onClick={() => setSelectedProject(proj)}
                          disabled={!evalRes.eligible}
                          className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                            evalRes.eligible
                              ? 'bg-[#5932D5] text-white hover:bg-[#211936]'
                              : 'cursor-not-allowed bg-[#F5F2FC] text-[#211936]/45'
                          }`}
                        >
                          {evalRes.eligible ? 'Apply Now' : 'Locked'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {subView === 'applications' && (
        <div className="space-y-3">
          {myApplications.length === 0 ? (
            <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-8 text-center text-sm text-[#211936]/70">
              You have not applied to any projects yet. Explore Pehla Qadam opportunities!
            </div>
          ) : (
            myApplications.map((app) => {
              const proj = projects.find((p) => p.id === app.projectId);
              if (!proj) return null;
              return (
                <div
                  key={app.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#5932D5]">
                      {proj.organisationName} · Applied {app.appliedDate}
                    </div>
                    <h4 className="font-display text-base font-bold text-[#211936]">
                      {proj.title}
                    </h4>
                    <div className="mt-1 text-xs text-[#211936]/70">
                      PKR {proj.paymentPkr.toLocaleString()} · {proj.durationWeeks} weeks ·{' '}
                      {proj.arrangement}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3.5 py-1 text-xs font-bold ${getStatusBadgeStyle(
                        app.status
                      )}`}
                    >
                      {app.status}
                    </span>

                    {['Applied', 'Under Review'].includes(app.status) && (
                      <button
                        onClick={() => withdrawApplication(app.id)}
                        className="rounded-xl border border-[#B9A2F4] px-3 py-1.5 text-xs font-semibold text-[#211936] hover:bg-[#F5F2FC]"
                      >
                        Withdraw
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Project Detail & Fixed-Rule Eligibility Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#211936]/60 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#5932D5]">
                  <ShieldCheck className="h-4 w-4" />
                  {selectedProject.organisationName} · Verified Partner
                </div>
                <h3 className="mt-1 font-display text-xl font-extrabold text-[#211936]">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-lg p-1 text-[#211936]/60 hover:bg-[#F5F2FC] hover:text-[#211936]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#211936]/80">
              {selectedProject.description}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-[#F5F2FC] p-4 text-xs sm:grid-cols-4">
              <div>
                <div className="text-[#211936]/60">Payment</div>
                <div className="font-display text-sm font-bold text-[#5932D5]">
                  PKR {selectedProject.paymentPkr.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-[#211936]/60">Duration</div>
                <div className="font-bold text-[#211936]">
                  {selectedProject.durationWeeks} weeks
                </div>
              </div>
              <div>
                <div className="text-[#211936]/60">Hours</div>
                <div className="font-bold text-[#211936]">
                  {selectedProject.workingHoursPerWeek} hrs/wk
                </div>
              </div>
              <div>
                <div className="text-[#211936]/60">Arrangement</div>
                <div className="font-bold text-[#211936]">{selectedProject.arrangement}</div>
              </div>
            </div>

            {/* Safar Transport Breakdown Inside Project Details */}
            {selectedProject.officeDaysTotal > 0 && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B9A2F4]/50 bg-white p-4 text-xs">
                <div>
                  <div className="font-bold text-[#211936]">
                    Safar Commute Support Included
                  </div>
                  <div className="text-[#211936]/70">
                    {selectedProject.officeDaysTotal} office days × PKR{' '}
                    {selectedProject.safarPerDayPkr}/day ={' '}
                    <strong>
                      PKR{' '}
                      {(
                        selectedProject.officeDaysTotal * selectedProject.safarPerDayPkr
                      ).toLocaleString()}
                    </strong>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedProject(null);
                    setYouthTab('safar');
                  }}
                  className="rounded-xl bg-[#F9D84F] px-3 py-1.5 font-bold text-[#211936]"
                >
                  View in Safar →
                </button>
              </div>
            )}

            {/* Fixed-Rule Eligibility Breakdown */}
            {(() => {
              const evalRes = evaluateFixedEligibility(selectedProject, youth);
              const existingApp = myApplications.find(
                (a) => a.projectId === selectedProject.id
              );

              return (
                <>
                  <div className="mt-4 rounded-2xl border border-[#B9A2F4]/40 bg-[#F5F2FC] p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#5932D5]">
                      Fixed-Rule Eligibility Check (No AI)
                    </div>
                    <div className="mt-2.5 space-y-2">
                      {evalRes.rules.map((r) => (
                        <div
                          key={r.label}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#211936]">
                            {r.passed ? (
                              <CheckCircle2 className="h-4 w-4 text-[#5932D5]" />
                            ) : (
                              <Lock className="h-4 w-4 text-[#211936]/45" />
                            )}
                            {r.label}
                          </span>
                          <span className="text-[#211936]/75">{r.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap justify-end gap-2">
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="rounded-xl border border-[#B9A2F4] px-4 py-2.5 text-xs font-semibold text-[#211936]"
                    >
                      Close
                    </button>

                    {existingApp ? (
                      <span
                        className={`inline-flex items-center rounded-xl px-4 py-2.5 text-xs font-bold ${getStatusBadgeStyle(
                          existingApp.status
                        )}`}
                      >
                        Status: {existingApp.status}
                      </span>
                    ) : evalRes.eligible ? (
                      <button
                        onClick={() => {
                          applyToProject(selectedProject.id);
                          setSelectedProject(null);
                          setSubView('applications');
                        }}
                        className="rounded-xl bg-[#5932D5] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#211936]"
                      >
                        Submit Application
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setSelectedProject(null);
                          setYouthTab('hunar');
                        }}
                        className="rounded-xl bg-[#F9D84F] px-4 py-2.5 text-xs font-bold text-[#211936]"
                      >
                        Earn Credits / Skills in Hunar →
                      </button>
                    )}
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
