import React, { useState } from 'react';
import {
  Bus,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  X,
} from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { evaluateFixedEligibility, SKILL_CATEGORIES } from '../../data/mockData';
import { ProjectListing, WorkArrangement } from '../../types/genzip';
import {
  Badge,
  Button,
  Card,
  CardTitle,
  ChipGroup,
  Field,
  HeroAside,
  Modal,
  PageHero,
  RangeInput,
  SearchInput,
  Select,
  Tabs,
  cardClass,
  cx,
  statusClass,
} from '../ui';

const ARRANGEMENTS = ['All', 'Remote', 'Hybrid', 'On-site'] as const;

/** Small rounded tag used in project card metadata. */
function MetaTag({ icon, children }: { icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-lg bg-canvas px-2.5 py-1 text-ink">
      {icon}
      {children}
    </span>
  );
}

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

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Module 2 · Pehla Qadam"
        title="Your first step into paid work."
        description="Explore verified 2–6 week paid projects (illustrative demo listings). Eligibility is evaluated using fixed, transparent criteria — skill credits, relevant skills, location, and weekly hours (no AI)."
        aside={<HeroAside label="Available Credits" value={`${youth.creditsAvailable} Credits`} />}
      />

      {/* Marketplace vs Applications Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          value={subView}
          onChange={setSubView}
          items={[
            { id: 'marketplace', label: `Explore Projects (${projects.length})` },
            { id: 'applications', label: `My Applications (${myApplications.length})` },
          ]}
        />

        <Button variant="ghost" icon={<Bus className="h-3.5 w-3.5" />} onClick={() => setYouthTab('safar')}>
          Open Safar Transport Filters
        </Button>
      </div>

      {subView === 'marketplace' && (
        <div className="space-y-5">
          {/* Search & Filters */}
          <Card padding="sm" className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <SearchInput
                className="min-w-[240px] flex-1"
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search by project title or organisation..."
              />
              <ChipGroup
                options={ARRANGEMENTS}
                value={arrangementFilter}
                onChange={setArrangementFilter}
              />
            </div>

            <div className="grid gap-3 pt-1 sm:grid-cols-3">
              <Field label="Category" variant="filter">
                <Select
                  variant="filter"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="All">All Skill Categories</option>
                  {SKILL_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field label="Location / Area" variant="filter">
                <Select
                  variant="filter"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                >
                  <option value="All">All Karachi & Remote</option>
                  {uniqueLocations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field
                variant="filter"
                label={
                  <span className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1">
                      <SlidersHorizontal className="h-3 w-3 text-primary" /> Min Payment
                    </span>
                    <span className="font-bold text-primary">PKR {minPayFilter.toLocaleString()}+</span>
                  </span>
                }
              >
                <RangeInput
                  min={0}
                  max={18000}
                  step={1000}
                  value={minPayFilter}
                  onChange={(e) => setMinPayFilter(Number(e.target.value))}
                  className="mt-2.5"
                />
              </Field>
            </div>
          </Card>

          {/* Project Listings Grid */}
          <div className="grid gap-4 md:grid-cols-2">
            {filteredProjects.map((proj) => {
              const evalRes = evaluateFixedEligibility(proj, youth);
              const existingApp = myApplications.find((a) => a.projectId === proj.id);

              return (
                <div
                  key={proj.id}
                  className={cx(cardClass({ interactive: true }), 'flex flex-col justify-between')}
                >
                  <div className="space-y-3">
                    {/* Top Row: Org + Payment */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink font-display text-sm font-extrabold text-accent">
                          {proj.organisationInitials}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                            <span>{proj.organisationName}</span>
                            {proj.verifiedOrg && <ShieldCheck className="h-3.5 w-3.5 text-primary" />}
                          </div>
                          <CardTitle>{proj.title}</CardTitle>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="font-display text-lg font-extrabold text-primary">
                          PKR {proj.paymentPkr.toLocaleString()}
                        </div>
                        <div className="text-[11px] font-medium text-ink/65">{proj.durationWeeks} weeks</div>
                      </div>
                    </div>

                    {/* Metadata Tags */}
                    <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                      <span className="rounded-lg bg-accent px-2.5 py-1 text-ink">{proj.arrangement}</span>
                      <MetaTag icon={<MapPin className="h-3 w-3 text-primary" />}>{proj.location}</MetaTag>
                      <MetaTag icon={<Clock className="h-3 w-3 text-primary" />}>
                        {proj.workingHoursPerWeek} hrs/wk
                      </MetaTag>
                      <MetaTag icon={<Users className="h-3 w-3 text-primary" />}>
                        {proj.positionsAvailable} positions
                      </MetaTag>
                      <MetaTag icon={<Calendar className="h-3 w-3 text-primary" />}>Due {proj.deadline}</MetaTag>
                    </div>

                    {/* Required Skills & Credits */}
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-canvas px-3 py-2 text-xs">
                      <div>
                        <span className="font-semibold text-ink/70">Skills: </span>
                        <span className="font-bold text-ink">{proj.requiredSkills.join(', ')}</span>
                      </div>
                      <Badge tone="white">Min {proj.requiredSkillCredits} Credits</Badge>
                    </div>

                    {/* Safar Preview if Office Days > 0 */}
                    {proj.officeDaysTotal > 0 && (
                      <div className="flex items-center justify-between rounded-xl border border-primary-soft/40 bg-white px-3 py-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                          <Bus className="h-3.5 w-3.5 text-primary" />
                          Safar Support ({proj.officeDaysTotal} office days × PKR {proj.safarPerDayPkr})
                        </span>
                        <span className="font-bold text-primary">
                          +PKR {(proj.officeDaysTotal * proj.safarPerDayPkr).toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-primary-soft/30 pt-3">
                    <span
                      className={cx(
                        'inline-flex items-center gap-1 text-xs font-bold',
                        evalRes.eligible ? 'text-primary' : 'text-ink/60'
                      )}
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
                      <Button variant="outline" onClick={() => setSelectedProject(proj)}>
                        Details
                      </Button>

                      {existingApp ? (
                        <span
                          className={cx(
                            'rounded-xl px-3.5 py-2 text-xs font-bold',
                            statusClass(existingApp.status)
                          )}
                        >
                          {existingApp.status}
                        </span>
                      ) : evalRes.eligible ? (
                        <Button onClick={() => setSelectedProject(proj)}>Apply Now</Button>
                      ) : (
                        <button
                          disabled
                          className="cursor-not-allowed rounded-xl bg-canvas px-3.5 py-2 text-xs font-semibold text-ink/45"
                        >
                          Locked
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
            <div className="rounded-2xl border border-primary-soft/40 bg-white p-8 text-center text-sm text-ink/70">
              You have not applied to any projects yet. Explore Pehla Qadam opportunities!
            </div>
          ) : (
            myApplications.map((app) => {
              const proj = projects.find((p) => p.id === app.projectId);
              if (!proj) return null;
              return (
                <Card key={app.id} className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-primary">
                      {proj.organisationName} · Applied {app.appliedDate}
                    </div>
                    <h4 className="font-display text-base font-bold text-ink">{proj.title}</h4>
                    <div className="mt-1 text-xs text-ink/70">
                      PKR {proj.paymentPkr.toLocaleString()} · {proj.durationWeeks} weeks ·{' '}
                      {proj.arrangement}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={cx('rounded-full px-3.5 py-1 text-xs font-bold', statusClass(app.status))}
                    >
                      {app.status}
                    </span>

                    {['Applied', 'Under Review'].includes(app.status) && (
                      <Button variant="outline" size="xs" onClick={() => withdrawApplication(app.id)}>
                        Withdraw
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })
          )}
        </div>
      )}

      {/* Project Detail & Fixed-Rule Eligibility Modal */}
      {selectedProject && (
        <Modal aria-label={selectedProject.title}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                <ShieldCheck className="h-4 w-4" />
                {selectedProject.organisationName} · Verified Partner
              </div>
              <h3 className="mt-1 font-display text-xl font-extrabold text-ink">{selectedProject.title}</h3>
            </div>
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close"
              className="rounded-lg p-1 text-ink/60 hover:bg-canvas hover:text-ink"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-ink/80">{selectedProject.description}</p>

          <div className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-canvas p-4 text-xs sm:grid-cols-4">
            <div>
              <div className="text-ink/60">Payment</div>
              <div className="font-display text-sm font-bold text-primary">
                PKR {selectedProject.paymentPkr.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-ink/60">Duration</div>
              <div className="font-bold text-ink">{selectedProject.durationWeeks} weeks</div>
            </div>
            <div>
              <div className="text-ink/60">Hours</div>
              <div className="font-bold text-ink">{selectedProject.workingHoursPerWeek} hrs/wk</div>
            </div>
            <div>
              <div className="text-ink/60">Arrangement</div>
              <div className="font-bold text-ink">{selectedProject.arrangement}</div>
            </div>
          </div>

          {/* Safar Transport Breakdown Inside Project Details */}
          {selectedProject.officeDaysTotal > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary-soft/50 bg-white p-4 text-xs">
              <div>
                <div className="font-bold text-ink">Safar Commute Support Included</div>
                <div className="text-ink/70">
                  {selectedProject.officeDaysTotal} office days × PKR {selectedProject.safarPerDayPkr}/day ={' '}
                  <strong>
                    PKR{' '}
                    {(selectedProject.officeDaysTotal * selectedProject.safarPerDayPkr).toLocaleString()}
                  </strong>
                </div>
              </div>
              <Button
                variant="accent"
                size="xs"
                onClick={() => {
                  setSelectedProject(null);
                  setYouthTab('safar');
                }}
              >
                View in Safar →
              </Button>
            </div>
          )}

          {/* Fixed-Rule Eligibility Breakdown */}
          {(() => {
            const evalRes = evaluateFixedEligibility(selectedProject, youth);
            const existingApp = myApplications.find((a) => a.projectId === selectedProject.id);

            return (
              <>
                <div className="mt-4 rounded-2xl border border-primary-soft/40 bg-canvas p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-primary">
                    Fixed-Rule Eligibility Check (No AI)
                  </div>
                  <div className="mt-2.5 space-y-2">
                    {evalRes.rules.map((r) => (
                      <div key={r.label} className="flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                          {r.passed ? (
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                          ) : (
                            <Lock className="h-4 w-4 text-ink/45" />
                          )}
                          {r.label}
                        </span>
                        <span className="text-ink/75">{r.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap justify-end gap-2">
                  <Button variant="outline" size="md" onClick={() => setSelectedProject(null)}>
                    Close
                  </Button>

                  {existingApp ? (
                    <span
                      className={cx(
                        'inline-flex items-center rounded-xl px-4 py-2.5 text-xs font-bold',
                        statusClass(existingApp.status)
                      )}
                    >
                      Status: {existingApp.status}
                    </span>
                  ) : evalRes.eligible ? (
                    <Button
                      size="md"
                      onClick={() => {
                        applyToProject(selectedProject.id);
                        setSelectedProject(null);
                        setSubView('applications');
                      }}
                    >
                      Submit Application
                    </Button>
                  ) : (
                    <Button
                      variant="accent"
                      size="md"
                      onClick={() => {
                        setSelectedProject(null);
                        setYouthTab('hunar');
                      }}
                    >
                      Earn Credits / Skills in Hunar →
                    </Button>
                  )}
                </div>
              </>
            );
          })()}
        </Modal>
      )}
    </div>
  );
}
