import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BadgeCheck, Check, SlidersHorizontal, X } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { evaluateFixedEligibility, SKILL_CATEGORIES } from '../../data/mockData';
import { num, pkr } from '../../lib/format';
import { duration, ease, fadeUp } from '../../lib/motion';
import type { ProjectApplication, ProjectListing, WorkArrangement } from '../../types/genzip';
import {
  Button,
  ChipGroup,
  DefinitionList,
  EmptyState,
  Field,
  HeroStat,
  HeroStats,
  LinkButton,
  List,
  Page,
  PageHero,
  Panel,
  Ring,
  Row,
  SearchInput,
  SegmentedControl,
  Select,
  Sheet,
  Slider,
  Status,
  Tag,
  applicationTone,
  cx,
} from '../ui';

const ARRANGEMENTS = ['All', 'Remote', 'Hybrid', 'On-site'] as const;
const MAX_PAY = 18000;

function OrgMark({ initials }: { initials: string }) {
  return (
    <span className="hidden h-10 w-10 items-center justify-center rounded-xl bg-glacier-soft text-[13px] font-semibold sm:flex">
      {initials}
    </span>
  );
}

function Collapse({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1, transition: { duration: duration.slow, ease: ease.out } }}
          exit={{ height: 0, opacity: 0, transition: { duration: duration.base, ease: ease.inOut } }}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------ Project details ----------------------------- */

function ProjectSheet({ project, application }: { project: ProjectListing | undefined; application?: ProjectApplication }) {
  const { youth, openProject, applyToProject, withdrawApplication, setYouthTab } = useGenZip();
  // Keep showing the last project while the sheet animates out.
  const [shown, setShown] = useState(project);
  if (project && project !== shown) setShown(project);
  const p = project ?? shown;
  const result = p ? evaluateFixedEligibility(p, youth) : null;
  const canWithdraw = application && ['Applied', 'Under Review'].includes(application.status);

  let footer: React.ReactNode = null;
  if (p && result) {
    if (application) {
      footer = (
        <div className="flex w-full items-center justify-between gap-3">
          <Status tone={applicationTone(application.status)}>{application.status}</Status>
          {canWithdraw && (
            <Button variant="secondary" onClick={() => withdrawApplication(application.id)}>
              Withdraw
            </Button>
          )}
        </div>
      );
    } else if (result.eligible) {
      footer = (
        <Button block size="lg" onClick={() => applyToProject(p.id)}>
          Apply for {pkr(p.paymentPkr)}
        </Button>
      );
    } else {
      footer = (
        <div className="flex w-full flex-wrap items-center justify-between gap-3">
          <span className="text-sm text-muted">You don't meet every rule yet.</span>
          <Button variant="secondary" onClick={() => setYouthTab('hunar')}>
            Earn credits in Hunar
          </Button>
        </div>
      );
    }
  }

  return (
    <Sheet
      open={Boolean(project)}
      onClose={() => openProject(null)}
      size="lg"
      title={p?.title ?? ''}
      description={
        p && (
          <span className="inline-flex items-center gap-1.5">
            {p.organisationName}
            {p.verifiedOrg && <BadgeCheck className="h-4 w-4 text-positive" strokeWidth={2} aria-label="Verified" />}
          </span>
        )
      }
      footer={footer}
    >
      {p && result && (
        <div className="space-y-7">
          <p className="text-[15px] leading-relaxed text-muted">{p.description}</p>

          <section>
            <h3 className="text-[13px] font-medium text-muted">Eligibility</h3>
            <ul className="mt-2 space-y-px overflow-hidden rounded-xl border border-line">
              {result.rules.map((r, i) => (
                <motion.li
                  key={r.label}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: duration.slow, ease: ease.out, delay: 0.12 + i * 0.05 }}
                  className="flex items-start gap-3 bg-surface px-4 py-3 not-last:border-b not-last:border-line"
                >
                  <span
                    className={cx(
                      'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                      r.passed ? 'bg-positive-soft text-positive' : 'bg-negative-soft text-negative'
                    )}
                  >
                    {r.passed ? <Check className="h-3 w-3" strokeWidth={3} /> : <X className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-medium">{r.label}</div>
                    <div className="text-[13px] text-muted">{r.detail}</div>
                  </div>
                </motion.li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-[13px] font-medium text-muted">Details</h3>
            <DefinitionList
              className="mt-1"
              items={[
                { label: 'Payment', value: pkr(p.paymentPkr) },
                { label: 'Hourly rate', value: pkr(p.hourlyRatePkr) },
                { label: 'Duration', value: `${p.durationWeeks} weeks` },
                { label: 'Hours', value: `${p.workingHoursPerWeek} a week, ${p.daytimeWindow}` },
                { label: 'Where', value: `${p.arrangement} · ${p.location}` },
                { label: 'Places', value: p.positionsAvailable },
                { label: 'Apply by', value: p.deadline },
              ]}
            />
          </section>

          {p.officeDaysTotal > 0 && (
            <section className="flex items-center justify-between gap-4 rounded-xl bg-accent-soft px-4 py-3.5">
              <div>
                <div className="text-sm font-medium">Safar transport support</div>
                <div className="text-[13px] text-muted">
                  {p.officeDaysTotal} office days × {pkr(p.safarPerDayPkr)}
                </div>
              </div>
              <span className="tabular text-sm font-semibold">+{pkr(p.officeDaysTotal * p.safarPerDayPkr)}</span>
            </section>
          )}

          <section>
            <h3 className="text-[13px] font-medium text-muted">Skills</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {p.requiredSkills.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
              <Tag tone="outline">{p.requiredSkillCredits} credits needed</Tag>
            </div>
          </section>
        </div>
      )}
    </Sheet>
  );
}

/* ----------------------------------- View ----------------------------------- */

export function PehlaQadamView() {
  const { youth, projects, applications, withdrawApplication, openProjectId, openProject } = useGenZip();

  const [view, setView] = useState<'projects' | 'applications'>('projects');
  const [query, setQuery] = useState('');
  const [arrangement, setArrangement] = useState<'All' | WorkArrangement>('All');
  const [category, setCategory] = useState('All');
  const [location, setLocation] = useState('All');
  const [minPay, setMinPay] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const myApps = applications.filter((a) => a.applicantId === youth.id);
  const appFor = (projectId: string) => myApps.find((a) => a.projectId === projectId);
  const locations = useMemo(() => Array.from(new Set(projects.map((p) => p.nearHomeArea || p.location))), [projects]);

  const q = query.trim().toLowerCase();
  const filtered = projects.filter((p) => {
    const where = (p.nearHomeArea || p.location).toLowerCase();
    return (
      (!q || p.title.toLowerCase().includes(q) || p.organisationName.toLowerCase().includes(q)) &&
      (arrangement === 'All' || p.arrangement === arrangement) &&
      (category === 'All' || p.category === category) &&
      (location === 'All' || where.includes(location.toLowerCase())) &&
      p.paymentPkr >= minPay
    );
  });
  const eligibleCount = filtered.filter((p) => evaluateFixedEligibility(p, youth).eligible).length;
  const extraFilters = (category !== 'All' ? 1 : 0) + (location !== 'All' ? 1 : 0) + (minPay > 0 ? 1 : 0);
  const anyFilter = extraFilters > 0 || arrangement !== 'All' || q !== '';

  const clearFilters = () => {
    setQuery('');
    setArrangement('All');
    setCategory('All');
    setLocation('All');
    setMinPay(0);
  };

  const openProjectData = projects.find((p) => p.id === openProjectId);
  const qualifyCount = projects.filter((p) => evaluateFixedEligibility(p, youth).eligible).length;
  const qualifyPct = projects.length ? (qualifyCount / projects.length) * 100 : 0;
  const topPay = projects.reduce((m, p) => Math.max(m, p.paymentPkr), 0);

  return (
    <Page>
      <PageHero
        eyebrow="Module 02"
        title="Pehla Qadam"
        urdu="پہلا قدم"
        description="Vetted 2–6 week paid projects. Four fixed rules decide eligibility: skill credits, a matching skill, location and weekly hours."
        aside={
          <Ring value={qualifyPct} size={112} stroke={9} tone="dark" label={`You qualify for ${qualifyCount} of ${projects.length} projects`}>
            <span className="tabular text-2xl font-semibold">{qualifyCount}/{projects.length}</span>
            <span className="text-[11px] text-on-navy">you qualify</span>
          </Ring>
        }
      >
        <HeroStats>
          <HeroStat label="Open projects" value={projects.length} />
          <HeroStat label="You qualify for" value={qualifyCount} />
          <HeroStat label="Your applications" value={myApps.length} />
          <HeroStat label="Top pay" value={pkr(topPay)} />
        </HeroStats>
      </PageHero>

      <motion.div variants={fadeUp}>
        <SegmentedControl
          label="Show"
          value={view}
          onChange={setView}
          options={[
            { value: 'projects', label: 'Projects', count: projects.length },
            { value: 'applications', label: 'My applications', count: myApps.length },
          ]}
        />
      </motion.div>

      {view === 'projects' ? (
        <motion.div variants={fadeUp} className="space-y-4">
          <div className="space-y-3">
            <div className="flex gap-2">
              <SearchInput
                className="flex-1"
                value={query}
                onChange={setQuery}
                placeholder="Search projects or organisations"
                aria-label="Search projects"
              />
              <Button
                variant="secondary"
                onClick={() => setFiltersOpen((o) => !o)}
                aria-expanded={filtersOpen}
                icon={<SlidersHorizontal className="h-4 w-4" strokeWidth={1.75} />}
              >
                <span className="hidden sm:inline">Filters</span>
                {extraFilters > 0 && (
                  <span className="tabular flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[11px] text-white">
                    {extraFilters}
                  </span>
                )}
              </Button>
            </div>
            <ChipGroup label="Work arrangement" options={ARRANGEMENTS} value={arrangement} onChange={setArrangement} />
            <Collapse open={filtersOpen}>
              <Panel padded className="grid gap-4 sm:grid-cols-3">
                <Field label="Category">
                  <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="All">All categories</option>
                    {SKILL_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Area">
                  <Select value={location} onChange={(e) => setLocation(e.target.value)}>
                    <option value="All">Anywhere</option>
                    {locations.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Minimum pay" value={minPay ? pkr(minPay) : 'Any'}>
                  <Slider value={minPay} min={0} max={MAX_PAY} step={1000} onChange={setMinPay} aria-label="Minimum pay" />
                </Field>
              </Panel>
            </Collapse>
          </div>

          <div className="flex items-center justify-between text-[13px] text-muted">
            <span className="tabular">
              {filtered.length} project{filtered.length === 1 ? '' : 's'} · {eligibleCount} you qualify for
            </span>
            {anyFilter && <LinkButton onClick={clearFilters}>Clear filters</LinkButton>}
          </div>

          <Panel>
            {filtered.length === 0 ? (
              <EmptyState action={<Button variant="secondary" size="sm" onClick={clearFilters}>Clear filters</Button>}>
                No projects match these filters.
              </EmptyState>
            ) : (
              <List>
                <AnimatePresence initial={false}>
                  {filtered.map((p) => {
                    const app = appFor(p.id);
                    const eligible = evaluateFixedEligibility(p, youth).eligible;
                    return (
                      <Row
                        key={p.id}
                        animated
                        onClick={() => openProject(p.id)}
                        leading={<OrgMark initials={p.organisationInitials} />}
                        title={p.title}
                        meta={`${p.organisationName} · ${p.durationWeeks} wks · ${p.arrangement} · ${p.location}`}
                        trailing={
                          <div className="flex flex-col items-end gap-1">
                            <span className="tabular text-sm font-medium">{pkr(p.paymentPkr)}</span>
                            {app ? (
                              <Status tone={applicationTone(app.status)}>{app.status}</Status>
                            ) : eligible ? (
                              <Status tone="positive">Eligible</Status>
                            ) : (
                              <Status tone="neutral">Not yet</Status>
                            )}
                          </div>
                        }
                      />
                    );
                  })}
                </AnimatePresence>
              </List>
            )}
          </Panel>
        </motion.div>
      ) : (
        <motion.div variants={fadeUp}>
          <Panel>
            {myApps.length === 0 ? (
              <EmptyState action={<Button variant="secondary" size="sm" onClick={() => setView('projects')}>Browse projects</Button>}>
                You haven't applied to anything yet.
              </EmptyState>
            ) : (
              <List>
                <AnimatePresence initial={false}>
                  {myApps.map((a) => {
                    const p = projects.find((x) => x.id === a.projectId);
                    if (!p) return null;
                    const canWithdraw = ['Applied', 'Under Review'].includes(a.status);
                    return (
                      <Row
                        key={a.id}
                        animated
                        leading={<OrgMark initials={p.organisationInitials} />}
                        title={p.title}
                        meta={`${p.organisationName} · Applied ${a.appliedDate} · ${pkr(p.paymentPkr)}`}
                        trailing={
                          <>
                            <Status tone={applicationTone(a.status)}>{a.status}</Status>
                            {canWithdraw && (
                              <Button variant="ghost" size="sm" onClick={() => withdrawApplication(a.id)}>
                                Withdraw
                              </Button>
                            )}
                          </>
                        }
                      >
                        {a.employerFeedback && (
                          <p className="mt-2 text-[13px] leading-relaxed text-muted">
                            “{a.employerFeedback}”{a.employerRating ? ` · ${num(a.employerRating)}/5` : ''}
                          </p>
                        )}
                      </Row>
                    );
                  })}
                </AnimatePresence>
              </List>
            )}
          </Panel>
        </motion.div>
      )}

      <ProjectSheet project={openProjectData} application={openProjectData ? appFor(openProjectData.id) : undefined} />
    </Page>
  );
}
