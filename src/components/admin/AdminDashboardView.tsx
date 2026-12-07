import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BadgeCheck, Inbox, Info, Plus, Sparkles, Wallet } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { SKILL_CATEGORIES } from '../../data/mockData';
import { num, pkr } from '../../lib/format';
import { fadeUp } from '../../lib/motion';
import type { AdminTab, ApplicationStatus, WorkArrangement } from '../../types/genzip';
import {
  AnimatedNumber,
  Avatar,
  Button,
  DefinitionList,
  Field,
  HeroStat,
  HeroStats,
  Input,
  List,
  MetricCard,
  MetricGrid,
  Page,
  PageHero,
  Panel,
  ProgressBar,
  Ring,
  Row,
  Section,
  Select,
  Sheet,
  Status,
  Tag,
  Textarea,
  applicationTone,
} from '../ui';

const APPLICATION_STATUSES: ApplicationStatus[] = [
  'Applied',
  'Under Review',
  'Shortlisted',
  'Accepted',
  'Rejected',
  'Completed',
];

/** Pilot figures: an illustrative 100-participant snapshot plus live demo changes. */
function usePilotMetrics() {
  const { applications, wallet } = useGenZip();
  const completed = 58 + applications.filter((a) => a.status === 'Completed').length;
  const distributed = 865000 + wallet.totalEarningsPkr;
  const avgEarnings = Math.round(distributed / Math.max(1, completed));
  return {
    completed,
    distributed,
    avgEarnings,
    kpi1Pct: Math.min(100, Math.round((completed / 60) * 100)),
    kpi2Pct: Math.min(100, Math.round((avgEarnings / 15000) * 100)),
    applicationsReceived: 142 + applications.length,
  };
}

function OrgMark({ initials }: { initials: string }) {
  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-glacier-soft text-[13px] font-semibold">
      {initials}
    </span>
  );
}

function IllustrativeNote() {
  return (
    <motion.p variants={fadeUp} className="flex gap-2 text-[13px] leading-relaxed text-muted">
      <Info className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
      Illustrative figures: a projected 100-participant pilot combined with what you do in this demo. Not real pilot results.
    </motion.p>
  );
}

/* --------------------------------- Overview --------------------------------- */

function Overview() {
  const { projects, organisations, applications, youth, setAdminTab } = useGenZip();
  const m = usePilotMetrics();
  const youthPending = applications.filter(
    (a) => a.applicantId === youth.id && ['Applied', 'Under Review', 'Shortlisted', 'Accepted'].includes(a.status)
  ).length;

  const next: { tab: AdminTab; title: string; meta: string }[] = [
    {
      tab: 'applications',
      title: 'Review applications',
      meta: `${youth.fullName} has ${youthPending} open. Marking one completed pays out in Hisaab.`,
    },
    { tab: 'projects', title: 'Publish a project', meta: 'New projects appear in the youth app straight away.' },
    { tab: 'analytics', title: 'Check the three KPIs', meta: 'Baselines, 90-day targets and progress.' },
  ];

  return (
    <Page>
      <PageHero
        eyebrow="Organisation · Pilot overview"
        title="Karachi pilot"
        description="90 days, 100 participants, five partner organisations. Manage partners and projects, review applicants and track impact."
        aside={
          <Ring value={m.kpi1Pct} size={112} stroke={9} tone="dark" label={`${m.kpi1Pct}% of the completion target`}>
            <span className="tabular text-2xl font-semibold">{m.kpi1Pct}%</span>
            <span className="text-[11px] text-on-navy">of target</span>
          </Ring>
        }
        overlap={
          <MetricGrid columns={4}>
            <MetricCard icon={Inbox} label="Applications" value={<AnimatedNumber value={m.applicationsReceived} />} sub="Across all listings" onClick={() => setAdminTab('applications')} />
            <MetricCard icon={BadgeCheck} tone="positive" label="Projects completed" value={<AnimatedNumber value={m.completed} />} sub="Target 60 by day 90" onClick={() => setAdminTab('analytics')} />
            <MetricCard icon={Sparkles} tone="lemon" label="First-time earners" value={<AnimatedNumber value={m.completed} />} sub="All paid through Hisaab" />
            <MetricCard icon={Wallet} tone="navy" label="Paid out" value={<AnimatedNumber value={m.distributed} format={pkr} />} sub="Across the pilot" />
          </MetricGrid>
        }
      >
        <HeroStats>
          <HeroStat label="Registered" value="100" sub="Pilot target" />
          <HeroStat label="Active" value="84" sub="In Hunar or Pehla Qadam" />
          <HeroStat label="Women" value="64%" sub="Target at least 60%" />
          <HeroStat label="Open projects" value={projects.length} sub={`${organisations.length} partners`} />
        </HeroStats>
      </PageHero>
      <Section title="Next">
        <Panel>
          <List>
            {next.map((n) => (
              <Row key={n.tab} title={n.title} meta={n.meta} onClick={() => setAdminTab(n.tab)} />
            ))}
          </List>
        </Panel>
      </Section>
      <IllustrativeNote />
    </Page>
  );
}

/* ------------------------------- Organisations ------------------------------ */

function Organisations() {
  const { organisations, addOrganisation, toggleVerifyOrganisation } = useGenZip();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [sector, setSector] = useState('Technology & Services');
  const [area, setArea] = useState('Clifton');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const initials = name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');
    addOrganisation({
      name: name.trim(),
      initials: initials || 'ORG',
      sector,
      city: 'Karachi',
      area,
      verified: true,
      safetyTrained: true,
    });
    setName('');
    setOpen(false);
  };

  return (
    <Page>
      <PageHero
        eyebrow="Organisation"
        title="Partners"
        description="Only verified, safety-trained partners can publish projects."
        actions={
          <Button variant="accent" icon={<Plus className="h-4 w-4" />} onClick={() => setOpen(true)}>
            Add partner
          </Button>
        }
      >
        <HeroStats>
          <HeroStat label="Partners" value={organisations.length} />
          <HeroStat label="Verified" value={organisations.filter((o) => o.verified).length} />
          <HeroStat label="Active projects" value={organisations.reduce((n, o) => n + o.activeProjectsCount, 0)} />
          <HeroStat
            label="Average rating"
            value={(organisations.reduce((n, o) => n + o.rating, 0) / Math.max(1, organisations.length)).toFixed(1)}
          />
        </HeroStats>
      </PageHero>
      <motion.div variants={fadeUp}>
        <Panel>
          <List>
            <AnimatePresence initial={false}>
              {organisations.map((o) => (
                <Row
                  key={o.id}
                  animated
                  leading={<OrgMark initials={o.initials} />}
                  title={o.name}
                  meta={`${o.sector} · ${o.area}, ${o.city} · ${o.activeProjectsCount} active · ${o.rating.toFixed(1)} rating`}
                  trailing={
                    <>
                      <span className="hidden sm:block">
                        <Status tone={o.verified ? 'positive' : 'neutral'}>{o.verified ? 'Verified' : 'Pending'}</Status>
                      </span>
                      <Button size="sm" variant={o.verified ? 'ghost' : 'secondary'} onClick={() => toggleVerifyOrganisation(o.id)}>
                        {o.verified ? 'Revoke' : 'Verify'}
                      </Button>
                    </>
                  }
                />
              ))}
            </AnimatePresence>
          </List>
        </Panel>
      </motion.div>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="Add partner"
        description="New partners are added as verified for this demo."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="add-org">
              Add partner
            </Button>
          </>
        }
      >
        <form id="add-org" onSubmit={submit} className="space-y-4">
          <Field label="Name">
            <Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Karachi Digital Skills Lab" />
          </Field>
          <Field label="Sector">
            <Input value={sector} onChange={(e) => setSector(e.target.value)} />
          </Field>
          <Field label="Area of Karachi">
            <Input value={area} onChange={(e) => setArea(e.target.value)} />
          </Field>
        </form>
      </Sheet>
    </Page>
  );
}

/* --------------------------------- Projects --------------------------------- */

function Projects() {
  const { organisations, projects, createProject } = useGenZip();
  const [open, setOpen] = useState(false);
  const [orgId, setOrgId] = useState(organisations[0]?.id ?? 'org-1');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [pay, setPay] = useState(14000);
  const [weeks, setWeeks] = useState(4);
  const [hours, setHours] = useState(15);
  const [credits, setCredits] = useState(3);
  const [skill, setSkill] = useState<string>(SKILL_CATEGORIES[1]);
  const [arrangement, setArrangement] = useState<WorkArrangement>('Hybrid');
  const [location, setLocation] = useState('Karachi · Gulshan-e-Iqbal');
  const [officeDays, setOfficeDays] = useState(8);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const org = organisations.find((o) => o.id === orgId) ?? organisations[0];
    createProject({
      title: title.trim(),
      organisationId: org.id,
      organisationName: org.name,
      organisationInitials: org.initials,
      verifiedOrg: org.verified,
      category: skill,
      paymentPkr: pay,
      hourlyRatePkr: Math.max(207, Math.round(pay / (weeks * hours))),
      durationWeeks: weeks,
      requiredSkills: [skill, 'English Communication'],
      location,
      nearHomeArea: location.split('·')[1]?.trim() || location,
      workingHoursPerWeek: hours,
      daytimeWindow: '10:00 AM – 2:00 PM',
      arrangement,
      positionsAvailable: 3,
      deadline: '31 Dec 2026',
      requiredSkillCredits: credits,
      officeDaysTotal: arrangement === 'Remote' ? 0 : officeDays,
      safarPerDayPkr: arrangement === 'Remote' ? 0 : 400,
      description: desc.trim() || `Paid ${weeks}-week project by ${org.name} for 18–19 year olds.`,
    });
    setTitle('');
    setDesc('');
    setOpen(false);
  };

  return (
    <Page>
      <PageHero
        eyebrow="Organisation"
        title="Projects"
        description="Paid, 2–6 week projects. Published ones appear in the youth app's Explore tab."
        actions={
          <Button variant="accent" icon={<Plus className="h-4 w-4" />} onClick={() => setOpen(true)}>
            New project
          </Button>
        }
      >
        <HeroStats>
          <HeroStat label="Published" value={projects.length} />
          <HeroStat label="Places" value={projects.reduce((n, p) => n + p.positionsAvailable, 0)} />
          <HeroStat
            label="Average pay"
            value={pkr(projects.reduce((n, p) => n + p.paymentPkr, 0) / Math.max(1, projects.length))}
          />
          <HeroStat label="With Safar support" value={projects.filter((p) => p.officeDaysTotal > 0).length} />
        </HeroStats>
      </PageHero>
      <motion.div variants={fadeUp}>
        <Panel>
          <List>
            <AnimatePresence initial={false}>
              {projects.map((p) => (
                <Row
                  key={p.id}
                  animated
                  leading={<OrgMark initials={p.organisationInitials} />}
                  title={p.title}
                  meta={`${p.organisationName} · ${p.arrangement} · ${p.durationWeeks} wks · ${p.requiredSkillCredits}+ credits`}
                  trailing={
                    <div className="flex flex-col items-end gap-1">
                      <span className="tabular text-sm font-medium">{pkr(p.paymentPkr)}</span>
                      <span className="text-xs text-faint">{p.positionsAvailable} places</span>
                    </div>
                  }
                />
              ))}
            </AnimatePresence>
          </List>
        </Panel>
      </motion.div>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        size="lg"
        title="New project"
        description="Pay must meet the Sindh minimum wage of PKR 207 an hour."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="new-project">
              Publish
            </Button>
          </>
        }
      >
        <form id="new-project" onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Partner" className="sm:col-span-2">
            <Select value={orgId} onChange={(e) => setOrgId(e.target.value)}>
              {organisations.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Title" className="sm:col-span-2">
            <Input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Community newsletter assistant" />
          </Field>
          <Field label="Description" className="sm:col-span-2">
            <Textarea
              rows={3}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Deliverables, daytime hours and who will mentor them."
            />
          </Field>
          <Field label="Payment (PKR)">
            <Input type="number" min={5000} value={pay} onChange={(e) => setPay(Number(e.target.value))} />
          </Field>
          <Field label="Duration">
            <Select value={weeks} onChange={(e) => setWeeks(Number(e.target.value))}>
              {[2, 3, 4, 5, 6].map((w) => (
                <option key={w} value={w}>
                  {w} weeks
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Main skill">
            <Select value={skill} onChange={(e) => setSkill(e.target.value)}>
              {SKILL_CATEGORIES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </Select>
          </Field>
          <Field label="Skill credits needed">
            <Input type="number" min={1} max={8} value={credits} onChange={(e) => setCredits(Number(e.target.value))} />
          </Field>
          <Field label="Hours a week">
            <Input type="number" min={8} max={25} value={hours} onChange={(e) => setHours(Number(e.target.value))} />
          </Field>
          <Field label="Arrangement">
            <Select value={arrangement} onChange={(e) => setArrangement(e.target.value as WorkArrangement)}>
              <option value="Hybrid">Hybrid</option>
              <option value="Remote">Remote</option>
              <option value="On-site">On-site</option>
            </Select>
          </Field>
          <Field label="Location">
            <Input value={location} onChange={(e) => setLocation(e.target.value)} />
          </Field>
          <Field label="Office days" hint={arrangement === 'Remote' ? 'Not used for remote projects.' : 'Each earns PKR 400 Safar support.'}>
            <Input
              type="number"
              min={0}
              max={20}
              value={officeDays}
              disabled={arrangement === 'Remote'}
              onChange={(e) => setOfficeDays(Number(e.target.value))}
            />
          </Field>
        </form>
      </Sheet>
    </Page>
  );
}

/* ------------------------------- Applications ------------------------------- */

function Applications() {
  const { applications, projects, youth, updateApplicationStatus } = useGenZip();
  const initials = (name: string) =>
    name
      .split(' ')
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <Page>
      <PageHero
        eyebrow="Organisation"
        title="Applications"
        description={`Setting ${youth.fullName}'s application to Completed pays out in Hisaab and moves the pathway forward.`}
      >
        <HeroStats>
          {(['Applied', 'Under Review', 'Shortlisted', 'Completed'] as ApplicationStatus[]).map((st) => (
            <HeroStat key={st} label={st} value={applications.filter((a) => a.status === st).length} />
          ))}
        </HeroStats>
      </PageHero>
      <motion.div variants={fadeUp}>
        <Panel>
          <List>
            {applications.map((a) => {
              const p = projects.find((x) => x.id === a.projectId);
              const isDemoYouth = a.applicantId === youth.id;
              return (
                <Row
                  key={a.id}
                  leading={<Avatar initials={initials(a.applicantName)} tone={isDemoYouth ? 'ink' : 'soft'} />}
                  title={
                    <span className="flex flex-wrap items-center gap-2">
                      {a.applicantName}, {a.applicantAge}
                      {isDemoYouth && <Tag tone="accent">Demo account</Tag>}
                    </span>
                  }
                  meta={`${p?.title ?? 'Project'} · ${p?.organisationName ?? ''}`}
                  trailing={
                    <div className="w-[150px]">
                      <Select
                        aria-label={`Status for ${a.applicantName}`}
                        value={a.status}
                        onChange={(e) => updateApplicationStatus(a.id, e.target.value as ApplicationStatus)}
                      >
                        {APPLICATION_STATUSES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </Select>
                    </div>
                  }
                >
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted">
                    <Status tone={applicationTone(a.status)}>{a.status}</Status>
                    <span>{a.applicantEducation}</span>
                    <span>{a.applicantCredits} credits</span>
                    <span>{a.applicantSkills.join(', ')}</span>
                  </div>
                </Row>
              );
            })}
          </List>
        </Panel>
      </motion.div>
    </Page>
  );
}

/* ----------------------------------- KPIs ----------------------------------- */

const RING_TONE = { ink: 'stroke-ink', accent: 'stroke-accent', positive: 'stroke-positive' } as const;

interface KpiProps {
  index: number;
  title: string;
  value: React.ReactNode;
  caption: string;
  progress: number;
  tone: 'ink' | 'accent' | 'positive';
  rows: { label: string; value: React.ReactNode }[];
  measuredBy: string;
}

function Kpi({ index, title, value, caption, progress, tone, rows, measuredBy }: KpiProps) {
  return (
    <Panel padded className="flex flex-col">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="text-[13px] text-muted">
            <span className="tabular text-faint">KPI {index}</span> · {title}
          </div>
          <div className="mt-3 text-[30px] font-semibold leading-none tracking-[-0.03em]">{value}</div>
          <div className="mt-1.5 text-[13px] text-muted">{caption}</div>
        </div>
        <Ring value={progress} size={72} stroke={7} barClassName={RING_TONE[tone]} label={`${title}: ${progress}% of target`}>
          <span className="tabular text-[13px] font-semibold">{progress}%</span>
        </Ring>
      </div>
      <DefinitionList className="mt-4" items={rows} />
      <p className="mt-auto pt-4 text-[13px] text-faint">Measured by {measuredBy}</p>
    </Panel>
  );
}

function Analytics() {
  const m = usePilotMetrics();
  const bars = [
    { label: 'Youth enrolled', pct: 100, value: '100 of 100' },
    { label: 'Women taking part', pct: 64, value: '64%' },
    { label: 'Paid placements completed', pct: Math.min(100, m.completed), value: num(m.completed) },
    { label: 'Moved on to repeat or part-time work', pct: 25, value: '25%' },
    { label: 'Paid into own-name wallets', pct: 100, value: '100%' },
    { label: 'Participant satisfaction', pct: 94, value: '4.7 of 5' },
  ];

  return (
    <Page>
<PageHero
        eyebrow="Organisation"
        title="Impact"
        description="The pilot's three KPIs against their baselines and 90-day targets."
      >
        <HeroStats>
          <HeroStat label="First paid project" value={`${m.completed}%`} sub="Target 60%" />
          <HeroStat label="Average earnings" value={pkr(m.avgEarnings)} sub="Target PKR 15,000" />
          <HeroStat label="Women with own wallets" value="100%" sub="National baseline 14%" />
        </HeroStats>
      </PageHero>
      <motion.div variants={fadeUp} className="grid gap-4 lg:grid-cols-3">
        <Kpi
          index={1}
          title="First paid project"
          value={<AnimatedNumber value={m.completed} format={(n) => `${Math.round(n)}%`} />}
          caption={`${m.completed} of 100 participants`}
          progress={m.kpi1Pct}
          tone="ink"
          rows={[
            { label: 'Baseline', value: '0%' },
            { label: 'Target', value: '60%' },
            { label: 'Progress', value: `${m.kpi1Pct}%` },
          ]}
          measuredBy="partner sign-off in Pehla Qadam"
        />
        <Kpi
          index={2}
          title="Average earnings"
          value={<AnimatedNumber value={m.avgEarnings} format={pkr} />}
          caption="Per participant who completed"
          progress={m.kpi2Pct}
          tone="accent"
          rows={[
            { label: 'Baseline', value: pkr(0) },
            { label: 'Target', value: pkr(15000) },
            { label: 'Progress', value: `${m.kpi2Pct}%` },
          ]}
          measuredBy="payments recorded in Hisaab"
        />
        <Kpi
          index={3}
          title="Women with own-name wallets"
          value="100%"
          caption="64 of 64 women in the pilot"
          progress={100}
          tone="positive"
          rows={[
            { label: 'National baseline', value: '14%' },
            { label: 'Target', value: '100%' },
            { label: 'Progress', value: '100%' },
          ]}
          measuredBy="Hisaab wallets opened and paid into"
        />
      </motion.div>

      <Section title="Inclusion and outcomes">
        <Panel padded>
          <ul className="space-y-5">
            {bars.map((b) => (
              <li key={b.label}>
                <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
                  <span className="text-muted">{b.label}</span>
                  <span className="tabular font-medium">{b.value}</span>
                </div>
                <ProgressBar value={b.pct} label={b.label} />
              </li>
            ))}
          </ul>
        </Panel>
      </Section>
      <IllustrativeNote />
    </Page>
  );
}

export function AdminDashboardView() {
  const { adminTab } = useGenZip();
  switch (adminTab) {
    case 'organisations':
      return <Organisations />;
    case 'projects':
      return <Projects />;
    case 'applications':
      return <Applications />;
    case 'analytics':
      return <Analytics />;
    default:
      return <Overview />;
  }
}
