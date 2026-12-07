import React, { useState } from 'react';
import {
  BarChart3,
  Briefcase,
  Building2,
  Coins,
  PlusCircle,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { SKILL_CATEGORIES } from '../../data/mockData';
import { AdminTab, ApplicationStatus, WorkArrangement } from '../../types/genzip';
import {
  Badge,
  Button,
  Card,
  CardButton,
  CardHeader,
  CardTitle,
  Field,
  HeroAside,
  Input,
  PageHero,
  ProgressBar,
  Select,
  StatCard,
  TabItem,
  Tabs,
  Textarea,
  cardClass,
  cx,
} from '../ui';

const NAV_TABS: TabItem<AdminTab>[] = [
  { id: 'overview', label: 'Pilot Overview', icon: BarChart3 },
  { id: 'organisations', label: 'Organisations', icon: Building2 },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'applications', label: 'Applications', icon: UserCheck },
  { id: 'analytics', label: 'KPI & Impact', icon: TrendingUp },
];

const APPLICATION_STATUSES: ApplicationStatus[] = [
  'Applied',
  'Under Review',
  'Shortlisted',
  'Accepted',
  'Rejected',
  'Completed',
];

interface KpiCardProps {
  title: string;
  icon: React.ReactNode;
  value: React.ReactNode;
  valueClassName?: string;
  caption: string;
  progressPct: number;
  barTone: 'primary' | 'accent' | 'ink';
  rows: { label: string; value: React.ReactNode; highlight?: boolean }[];
  measuredBy: React.ReactNode;
}

/** One of the three pilot KPI cards on the analytics tab. */
function KpiCard({
  title,
  icon,
  value,
  valueClassName,
  caption,
  progressPct,
  barTone,
  rows,
  measuredBy,
}: KpiCardProps) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold uppercase tracking-wider text-primary">{title}</span>
        {icon}
      </div>
      <div className="mt-3 flex items-baseline justify-between">
        <span className={cx('font-display text-3xl font-extrabold', valueClassName ?? 'text-ink')}>
          {value}
        </span>
        <span className="text-xs font-semibold text-ink/65">{caption}</span>
      </div>
      <ProgressBar value={progressPct} tone={barTone} size="md" className="mt-2" />
      <div className="mt-3 space-y-1 text-xs text-ink/75">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between">
            <span>{row.label}</span>
            <strong className={cx(row.highlight && 'text-primary')}>{row.value}</strong>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-canvas p-2.5 text-[11px] text-ink/80">Measured by: {measuredBy}</div>
    </Card>
  );
}

export function AdminDashboardView() {
  const {
    adminTab,
    setAdminTab,
    organisations,
    projects,
    applications,
    youth,
    wallet,
    addOrganisation,
    toggleVerifyOrganisation,
    createProject,
    updateApplicationStatus,
  } = useGenZip();

  // Add Organisation Form
  const [orgName, setOrgName] = useState('');
  const [orgSector, setOrgSector] = useState('Technology & Services');
  const [orgArea, setOrgArea] = useState('Clifton, Karachi');

  // Create Project Form
  const [projOrgId, setProjOrgId] = useState(organisations[0]?.id || 'org-1');
  const [projTitle, setProjTitle] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projPay, setProjPay] = useState(14000);
  const [projWeeks, setProjWeeks] = useState(4);
  const [projHours, setProjHours] = useState(15);
  const [projCredits, setProjCredits] = useState(3);
  const [projSkill, setProjSkill] = useState<string>(SKILL_CATEGORIES[1]);
  const [projArrangement, setProjArrangement] = useState<WorkArrangement>('Hybrid');
  const [projLocation, setProjLocation] = useState('Karachi · Gulshan-e-Iqbal');
  const [projOfficeDays, setProjOfficeDays] = useState(8);

  // Pilot demo metrics (combined baseline 100-youth pilot snapshot + live demo deltas)
  const youthCompleted = applications.filter(
    (a) => a.applicantId === youth.id && a.status === 'Completed'
  ).length;
  const totalCompletedApps = 58 + applications.filter((a) => a.status === 'Completed').length;
  const totalDistributedPkr = 865000 + wallet.totalEarningsPkr;
  const avgDemoEarnings = Math.round(totalDistributedPkr / Math.max(1, totalCompletedApps));

  const kpi1Pct = Math.min(100, Math.round((totalCompletedApps / 60) * 100));
  const kpi2Pct = Math.min(100, Math.round((avgDemoEarnings / 15000) * 100));
  const kpi3Value = 100;

  const handleAddOrg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim()) return;
    const initials = orgName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');
    addOrganisation({
      name: orgName.trim(),
      initials: initials || 'ORG',
      sector: orgSector,
      city: 'Karachi',
      area: orgArea,
      verified: true,
      safetyTrained: true,
    });
    setOrgName('');
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim()) return;
    const org = organisations.find((o) => o.id === projOrgId) || organisations[0];
    createProject({
      title: projTitle.trim(),
      organisationId: org.id,
      organisationName: org.name,
      organisationInitials: org.initials,
      verifiedOrg: org.verified,
      category: projSkill,
      paymentPkr: Number(projPay),
      hourlyRatePkr: Math.max(207, Math.round(projPay / (projWeeks * projHours))),
      durationWeeks: Number(projWeeks),
      requiredSkills: [projSkill, 'English Communication'],
      location: projLocation,
      nearHomeArea: projLocation.split('·')[1]?.trim() || projLocation,
      workingHoursPerWeek: Number(projHours),
      daytimeWindow: '10:00 AM – 2:00 PM',
      arrangement: projArrangement,
      positionsAvailable: 3,
      deadline: '31 Dec 2026',
      requiredSkillCredits: Number(projCredits),
      officeDaysTotal: projArrangement === 'Remote' ? 0 : Number(projOfficeDays),
      safarPerDayPkr: projArrangement === 'Remote' ? 0 : 400,
      description:
        projDesc.trim() ||
        `Paid ${projWeeks}-week project by ${org.name} for 18–19 youth participants.`,
    });
    setProjTitle('');
    setProjDesc('');
  };

  const overviewStats = [
    { label: 'Registered Participants', value: '100', sub: 'Karachi Pilot Target' },
    { label: 'Active Participants', value: '84', sub: '84% active in Hunar/Pehla' },
    { label: 'Female Participation', value: '64%', sub: 'Exceeds ≥ 60% target' },
    { label: 'Available Projects', value: String(projects.length), sub: `${organisations.length} vetted partners` },
    { label: 'Applications Received', value: String(142 + applications.length), sub: 'Across 8+ listings' },
    { label: 'Projects Completed', value: String(totalCompletedApps), sub: 'Target: 60 at Day 90' },
    { label: 'First-Time Earners', value: String(totalCompletedApps), sub: '100% paid via Hisaab' },
    { label: 'Total Distributed', value: `PKR ${totalDistributedPkr.toLocaleString()}`, sub: 'Illustrative pilot sum' },
  ];

  const quickLinks: { tab: AdminTab; title: string; body: string }[] = [
    {
      tab: 'applications',
      title: 'Review Youth Applications →',
      body: `Shortlist, accept, or mark ${youth.fullName}’s live applications completed to credit Hisaab.`,
    },
    {
      tab: 'projects',
      title: 'Publish New Project →',
      body: 'Create a new 2–6 week role that appears immediately inside the Youth Explore tab.',
    },
    {
      tab: 'analytics',
      title: 'View 3-KPI Impact Monitor →',
      body: 'Inspect baseline, targets, and current illustrative progress for JazzWorld stakeholders.',
    },
  ];

  const analyticsBars = [
    { label: 'Youth Enrolled (100 / 100 target)', pct: 100, val: '100 Youth' },
    { label: 'Female Participation (≥ 60% target)', pct: 64, val: '64% Women' },
    { label: 'Paid Placements Completed', pct: totalCompletedApps, val: `${totalCompletedApps} Placements` },
    { label: 'Repeat-Work / Part-Time Progression', pct: 25, val: '25% Conversion' },
    { label: 'Own-Name Wallet Payments', pct: 100, val: '100% Direct' },
    { label: 'Participant Satisfaction Score', pct: 94, val: '4.7 / 5.0 ★' },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        tone="deep"
        eyebrow="Organisation & Programme Admin Dashboard · Illustrative Demo Data"
        title="GenZip Partner & 90-Day Karachi Pilot Console"
        description="Manage vetted partner organisations, publish paid projects, process youth applications, and monitor the three programme KPIs."
        aside={
          <HeroAside
            size="sm"
            label="Live Demo Sync"
            value={`Youth Completed: ${youthCompleted} · Wallet: PKR ${(
              wallet.totalEarningsPkr + wallet.transportAllowanceReceivedPkr
            ).toLocaleString()}`}
          />
        }
      >
        <Tabs tone="dark" className="mt-5" items={NAV_TABS} value={adminTab} onChange={setAdminTab} />
      </PageHero>

      {/* TAB 1: OVERVIEW */}
      {adminTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {overviewStats.map((card) => (
              <StatCard key={card.label} label={card.label} value={card.value} sub={card.sub} />
            ))}
          </div>

          {/* Quick Jump Panels */}
          <div className="grid gap-4 md:grid-cols-3">
            {quickLinks.map((link) => (
              <CardButton key={link.tab} onClick={() => setAdminTab(link.tab)}>
                <div className="font-display text-base font-bold text-ink">{link.title}</div>
                <p className="mt-1 text-xs text-ink/70">{link.body}</p>
              </CardButton>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: ORGANISATION MANAGEMENT */}
      {adminTab === 'organisations' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="space-y-3 lg:col-span-8">
            <CardTitle>Partner Organisations ({organisations.length})</CardTitle>
            <div className="grid gap-3 sm:grid-cols-2">
              {organisations.map((org) => (
                <div
                  key={org.id}
                  className="flex flex-col justify-between rounded-xl border border-primary-soft/35 bg-canvas p-4 text-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink font-display text-xs font-extrabold text-accent">
                          {org.initials}
                        </div>
                        <div>
                          <div className="font-display text-sm font-bold text-ink">{org.name}</div>
                          <div className="text-ink/65">{org.sector}</div>
                        </div>
                      </div>
                      <Badge size="xs" tone={org.verified ? 'accent' : 'muted'}>
                        {org.verified ? 'Verified ✓' : 'Pending'}
                      </Badge>
                    </div>
                    <div className="mt-2.5 text-ink/75">
                      {org.area}, {org.city} · {org.activeProjectsCount} active projects · Rating {org.rating}★
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <button
                      onClick={() => toggleVerifyOrganisation(org.id)}
                      className="rounded-lg bg-white px-3 py-1.5 font-semibold text-primary ring-1 ring-primary-soft/50 hover:bg-primary hover:text-white"
                    >
                      {org.verified ? 'Revoke Verification' : 'Verify Partner'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <form onSubmit={handleAddOrg} className={cx(cardClass(), 'space-y-3 lg:col-span-4')}>
            <CardTitle>Add Partner Organisation</CardTitle>
            <Field label="Organisation Name">
              <Input
                type="text"
                required
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="e.g., Karachi Digital Skills Lab"
              />
            </Field>
            <Field label="Sector">
              <Input type="text" value={orgSector} onChange={(e) => setOrgSector(e.target.value)} />
            </Field>
            <Field label="Karachi Area">
              <Input type="text" value={orgArea} onChange={(e) => setOrgArea(e.target.value)} />
            </Field>
            <Button type="submit" size="md" className="w-full" icon={<PlusCircle className="h-4 w-4" />}>
              Add & Verify Partner
            </Button>
          </form>
        </div>
      )}

      {/* TAB 3: PROJECT MANAGEMENT */}
      {adminTab === 'projects' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleCreateProject} className={cx(cardClass(), 'space-y-3 lg:col-span-5')}>
            <CardTitle>Create Paid Project Opportunity</CardTitle>

            <Field label="Partner Organisation">
              <Select value={projOrgId} onChange={(e) => setProjOrgId(e.target.value)}>
                {organisations.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
              </Select>
            </Field>

            <Field label="Project Title">
              <Input
                type="text"
                required
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="e.g., Community Newsletter Assistant"
              />
            </Field>

            <Field label="Description">
              <Textarea
                rows={2}
                value={projDesc}
                onChange={(e) => setProjDesc(e.target.value)}
                placeholder="Clear deliverables, daytime hours, and mentorship..."
              />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Payment (PKR)">
                <Input
                  type="number"
                  min={5000}
                  value={projPay}
                  onChange={(e) => setProjPay(Number(e.target.value))}
                />
              </Field>

              <Field label="Duration (2–6 Wks)">
                <Select value={projWeeks} onChange={(e) => setProjWeeks(Number(e.target.value))}>
                  {[2, 3, 4, 5, 6].map((w) => (
                    <option key={w} value={w}>
                      {w} Weeks
                    </option>
                  ))}
                </Select>
              </Field>

              <Field label="Required Skill">
                <Select value={projSkill} onChange={(e) => setProjSkill(e.target.value)}>
                  {SKILL_CATEGORIES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field label="Min Skill Credits">
                <Input
                  type="number"
                  min={1}
                  max={8}
                  value={projCredits}
                  onChange={(e) => setProjCredits(Number(e.target.value))}
                />
              </Field>

              <Field label="Hours / Week">
                <Input
                  type="number"
                  min={8}
                  max={25}
                  value={projHours}
                  onChange={(e) => setProjHours(Number(e.target.value))}
                />
              </Field>

              <Field label="Arrangement">
                <Select
                  value={projArrangement}
                  onChange={(e) => setProjArrangement(e.target.value as WorkArrangement)}
                >
                  <option value="Hybrid">Hybrid</option>
                  <option value="Remote">Remote</option>
                  <option value="On-site">On-site</option>
                </Select>
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Location">
                <Input type="text" value={projLocation} onChange={(e) => setProjLocation(e.target.value)} />
              </Field>
              <Field label="Office Days">
                <Input
                  type="number"
                  min={0}
                  max={20}
                  value={projOfficeDays}
                  onChange={(e) => setProjOfficeDays(Number(e.target.value))}
                />
              </Field>
            </div>

            <Button type="submit" size="md" className="w-full" icon={<PlusCircle className="h-4 w-4" />}>
              Publish Opportunity to Pehla Qadam
            </Button>
          </form>

          <Card className="space-y-3 lg:col-span-7">
            <CardTitle>Published Opportunities ({projects.length})</CardTitle>
            <div className="max-h-[540px] space-y-2.5 overflow-y-auto pr-1">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary-soft/35 bg-canvas p-3.5 text-xs"
                >
                  <div>
                    <div className="font-semibold text-primary">{p.organisationName}</div>
                    <div className="font-display text-sm font-bold text-ink">{p.title}</div>
                    <div className="text-ink/70">
                      {p.arrangement} · {p.location} · {p.durationWeeks} wks · Min {p.requiredSkillCredits} credits
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-sm font-extrabold text-primary">
                      PKR {p.paymentPkr.toLocaleString()}
                    </div>
                    <Badge size="xs">{p.positionsAvailable} openings</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* TAB 4: APPLICATION MANAGEMENT */}
      {adminTab === 'applications' && (
        <Card className="space-y-4">
          <CardHeader
            title={`Youth Applications (${applications.length})`}
            description={
              <>
                Updating <strong>{youth.fullName}</strong>’s application to <strong>Completed</strong> triggers simulated Hisaab payment and Agla Qadam progression.
              </>
            }
          />

          <div className="space-y-3">
            {applications.map((app) => {
              const proj = projects.find((p) => p.id === app.projectId);
              return (
                <div key={app.id} className="rounded-2xl border border-primary-soft/40 bg-canvas p-4 text-xs">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-bold text-ink">
                          {app.applicantName} ({app.applicantAge})
                        </span>
                        {app.applicantId === youth.id && <Badge size="xs">Live Demo Youth Account</Badge>}
                      </div>
                      <div className="mt-0.5 font-semibold text-primary">
                        Role: {proj?.title} · {proj?.organisationName} (PKR {proj?.paymentPkr.toLocaleString()})
                      </div>
                      <div className="mt-1 text-ink/75">
                        {app.applicantCity} · {app.applicantEducation} · Credits: <strong>{app.applicantCredits}</strong> · Skills: {app.applicantSkills.join(', ')}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {APPLICATION_STATUSES.map((st) => (
                        <button
                          key={st}
                          onClick={() => updateApplicationStatus(app.id, st)}
                          aria-pressed={app.status === st}
                          className={cx(
                            'rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition',
                            app.status === st
                              ? 'bg-primary text-white shadow-xs'
                              : 'bg-white text-ink ring-1 ring-primary-soft/50 hover:bg-primary-soft/30'
                          )}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* TAB 5: PILOT MONITORING & IMPACT MEASUREMENT (3 KPIs) */}
      {adminTab === 'analytics' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-primary-soft/40 bg-white p-4 text-xs font-medium text-ink">
            <ShieldCheck className="mr-1.5 inline h-4 w-4 text-primary" />
            <strong>Illustrative Demo Data:</strong> All metrics below reflect simulated 100-participant pilot projections combined with live demo interactions (not actual completed pilot outcomes).
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <KpiCard
              title="KPI 1 · First Paid Project Completion"
              icon={<Users className="h-4 w-4 text-primary" />}
              value={`${totalCompletedApps}%`}
              caption={`${totalCompletedApps} / 100 participants`}
              progressPct={kpi1Pct}
              barTone="primary"
              rows={[
                { label: 'Baseline:', value: '0% (first-time earners)' },
                { label: '90-Day Target:', value: '60% (60 of 100)', highlight: true },
                { label: 'Progress to Target:', value: `${kpi1Pct}%` },
              ]}
              measuredBy={
                <>
                  Partner sign-off in <strong>Pehla Qadam</strong>
                </>
              }
            />
            <KpiCard
              title="KPI 2 · Average Earnings"
              icon={<Coins className="h-4 w-4 text-primary" />}
              value={`PKR ${avgDemoEarnings.toLocaleString()}`}
              caption="per completer"
              progressPct={kpi2Pct}
              barTone="accent"
              rows={[
                { label: 'Baseline:', value: 'PKR 0' },
                { label: '90-Day Target:', value: 'PKR 15,000', highlight: true },
                { label: 'Progress to Target:', value: `${kpi2Pct}%` },
              ]}
              measuredBy={
                <>
                  Payments recorded in <strong>Hisaab</strong>
                </>
              }
            />
            <KpiCard
              title="KPI 3 · Women Own-Name Wallets"
              icon={<Wallet className="h-4 w-4 text-primary" />}
              value={`${kpi3Value}%`}
              valueClassName="text-primary"
              caption="64 of 64 pilot women"
              progressPct={kpi3Value}
              barTone="ink"
              rows={[
                { label: 'National Baseline:', value: '14% (full-service accounts)' },
                { label: '90-Day Target:', value: '100% of pilot women', highlight: true },
                { label: 'Progress to Target:', value: '100%' },
              ]}
              measuredBy={
                <>
                  Own-name <strong>Hisaab</strong> wallets opened & paid into
                </>
              }
            />
          </div>

          {/* Pilot Analytics Visual Breakdown */}
          <Card>
            <CardTitle>Pilot Analytics & Inclusion Breakdown (Illustrative Demo Data)</CardTitle>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {analyticsBars.map((bar) => (
                <div key={bar.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-ink">
                    <span>{bar.label}</span>
                    <span className="text-primary">{bar.val}</span>
                  </div>
                  <ProgressBar value={bar.pct} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
