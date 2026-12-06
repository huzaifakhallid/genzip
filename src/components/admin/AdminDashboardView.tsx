import React, { useState } from 'react';
import {
  Award,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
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
import { ApplicationStatus, WorkArrangement } from '../../types/genzip';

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

  const navTabs = [
    { id: 'overview' as const, label: 'Pilot Overview', icon: BarChart3 },
    { id: 'organisations' as const, label: 'Organisations', icon: Building2 },
    { id: 'projects' as const, label: 'Projects', icon: Briefcase },
    { id: 'applications' as const, label: 'Applications', icon: UserCheck },
    { id: 'analytics' as const, label: 'KPI & Impact', icon: TrendingUp },
  ];

  return (
    <div className="space-y-6">
      {/* Admin Header */}
      <div className="rounded-3xl bg-gradient-to-r from-[#211936] via-[#342269] to-[#5932D5] p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9D84F] px-3 py-1 text-xs font-bold text-[#211936]">
              Organisation & Programme Admin Dashboard · Illustrative Demo Data
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold">
              GenZip Partner & 90-Day Karachi Pilot Console
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#B9A2F4]">
              Manage vetted partner organisations, publish paid projects, process youth applications, and monitor the three programme KPIs.
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-2.5 text-right text-xs ring-1 ring-white/15">
            <div className="text-[#B9A2F4]">Live Demo Sync</div>
            <div className="font-display text-sm font-bold text-[#F9D84F]">
              Youth Completed: {youthCompleted} · Wallet: PKR{' '}
              {(wallet.totalEarningsPkr + wallet.transportAllowanceReceivedPkr).toLocaleString()}
            </div>
          </div>
        </div>

        {/* Sub-navigation */}
        <div className="mt-5 flex flex-wrap gap-2">
          {navTabs.map((t) => {
            const Icon = t.icon;
            const active = adminTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setAdminTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-[#F9D84F] text-[#211936] shadow'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: OVERVIEW */}
      {adminTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Registered Participants', value: '100', sub: 'Karachi Pilot Target' },
              { label: 'Active Participants', value: '84', sub: '84% active in Hunar/Pehla' },
              { label: 'Female Participation', value: '64%', sub: 'Exceeds ≥ 60% target' },
              { label: 'Available Projects', value: String(projects.length), sub: `${organisations.length} vetted partners` },
              { label: 'Applications Received', value: String(142 + applications.length), sub: 'Across 8+ listings' },
              { label: 'Projects Completed', value: String(totalCompletedApps), sub: 'Target: 60 at Day 90' },
              { label: 'First-Time Earners', value: String(totalCompletedApps), sub: '100% paid via Hisaab' },
              { label: 'Total Distributed', value: `PKR ${totalDistributedPkr.toLocaleString()}`, sub: 'Illustrative pilot sum' },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 shadow-sm"
              >
                <div className="text-xs font-semibold text-[#211936]/65">{card.label}</div>
                <div className="mt-1 font-display text-2xl font-extrabold text-[#211936]">
                  {card.value}
                </div>
                <div className="mt-1 text-[11px] font-semibold text-[#5932D5]">{card.sub}</div>
              </div>
            ))}
          </div>

          {/* Quick Jump Panels */}
          <div className="grid gap-4 md:grid-cols-3">
            <button
              onClick={() => setAdminTab('applications')}
              className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 text-left shadow-sm transition hover:border-[#5932D5]"
            >
              <div className="font-display text-base font-bold text-[#211936]">
                Review Youth Applications →
              </div>
              <p className="mt-1 text-xs text-[#211936]/70">
                Shortlist, accept, or mark {youth.fullName}’s live applications completed to credit Hisaab.
              </p>
            </button>
            <button
              onClick={() => setAdminTab('projects')}
              className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 text-left shadow-sm transition hover:border-[#5932D5]"
            >
              <div className="font-display text-base font-bold text-[#211936]">
                Publish New Project →
              </div>
              <p className="mt-1 text-xs text-[#211936]/70">
                Create a new 2–6 week role that appears immediately inside the Youth Explore tab.
              </p>
            </button>
            <button
              onClick={() => setAdminTab('analytics')}
              className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 text-left shadow-sm transition hover:border-[#5932D5]"
            >
              <div className="font-display text-base font-bold text-[#211936]">
                View 3-KPI Impact Monitor →
              </div>
              <p className="mt-1 text-xs text-[#211936]/70">
                Inspect baseline, targets, and current illustrative progress for JazzWorld stakeholders.
              </p>
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: ORGANISATION MANAGEMENT */}
      {adminTab === 'organisations' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm lg:col-span-8">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Partner Organisations ({organisations.length})
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {organisations.map((org) => (
                <div
                  key={org.id}
                  className="flex flex-col justify-between rounded-xl border border-[#B9A2F4]/35 bg-[#F5F2FC] p-4 text-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#211936] font-display text-xs font-extrabold text-[#F9D84F]">
                          {org.initials}
                        </div>
                        <div>
                          <div className="font-display text-sm font-bold text-[#211936]">
                            {org.name}
                          </div>
                          <div className="text-[#211936]/65">{org.sector}</div>
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          org.verified
                            ? 'bg-[#F9D84F] text-[#211936]'
                            : 'bg-white text-[#211936]/60'
                        }`}
                      >
                        {org.verified ? 'Verified ✓' : 'Pending'}
                      </span>
                    </div>
                    <div className="mt-2.5 text-[#211936]/75">
                      {org.area}, {org.city} · {org.activeProjectsCount} active projects · Rating {org.rating}★
                    </div>
                  </div>
                  <div className="mt-3 flex justify-end">
                    <button
                      onClick={() => toggleVerifyOrganisation(org.id)}
                      className="rounded-lg bg-white px-3 py-1.5 font-semibold text-[#5932D5] ring-1 ring-[#B9A2F4]/50 hover:bg-[#5932D5] hover:text-white"
                    >
                      {org.verified ? 'Revoke Verification' : 'Verify Partner'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleAddOrg}
            className="space-y-3 rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm lg:col-span-4"
          >
            <h3 className="font-display text-base font-bold text-[#211936]">
              Add Partner Organisation
            </h3>
            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Organisation Name</span>
              <input
                type="text"
                required
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="e.g., Karachi Digital Skills Lab"
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              />
            </label>
            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Sector</span>
              <input
                type="text"
                value={orgSector}
                onChange={(e) => setOrgSector(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              />
            </label>
            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Karachi Area</span>
              <input
                type="text"
                value={orgArea}
                onChange={(e) => setOrgArea(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              />
            </label>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#5932D5] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#211936]"
            >
              <PlusCircle className="h-4 w-4" />
              Add & Verify Partner
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: PROJECT MANAGEMENT */}
      {adminTab === 'projects' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleCreateProject}
            className="space-y-3 rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm lg:col-span-5"
          >
            <h3 className="font-display text-base font-bold text-[#211936]">
              Create Paid Project Opportunity
            </h3>

            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Partner Organisation</span>
              <select
                value={projOrgId}
                onChange={(e) => setProjOrgId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              >
                {organisations.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Project Title</span>
              <input
                type="text"
                required
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="e.g., Community Newsletter Assistant"
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              />
            </label>

            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Description</span>
              <textarea
                rows={2}
                value={projDesc}
                onChange={(e) => setProjDesc(e.target.value)}
                placeholder="Clear deliverables, daytime hours, and mentorship..."
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs">
                <span className="font-semibold text-[#211936]">Payment (PKR)</span>
                <input
                  type="number"
                  min={5000}
                  value={projPay}
                  onChange={(e) => setProjPay(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm"
                />
              </label>

              <label className="block text-xs">
                <span className="font-semibold text-[#211936]">Duration (2–6 Wks)</span>
                <select
                  value={projWeeks}
                  onChange={(e) => setProjWeeks(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm"
                >
                  {[2, 3, 4, 5, 6].map((w) => (
                    <option key={w} value={w}>
                      {w} Weeks
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs">
                <span className="font-semibold text-[#211936]">Required Skill</span>
                <select
                  value={projSkill}
                  onChange={(e) => setProjSkill(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm"
                >
                  {SKILL_CATEGORIES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs">
                <span className="font-semibold text-[#211936]">Min Skill Credits</span>
                <input
                  type="number"
                  min={1}
                  max={8}
                  value={projCredits}
                  onChange={(e) => setProjCredits(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm"
                />
              </label>

              <label className="block text-xs">
                <span className="font-semibold text-[#211936]">Hours / Week</span>
                <input
                  type="number"
                  min={8}
                  max={25}
                  value={projHours}
                  onChange={(e) => setProjHours(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm"
                />
              </label>

              <label className="block text-xs">
                <span className="font-semibold text-[#211936]">Arrangement</span>
                <select
                  value={projArrangement}
                  onChange={(e) => setProjArrangement(e.target.value as WorkArrangement)}
                  className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm"
                >
                  <option value="Hybrid">Hybrid</option>
                  <option value="Remote">Remote</option>
                  <option value="On-site">On-site</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs">
                <span className="font-semibold text-[#211936]">Location</span>
                <input
                  type="text"
                  value={projLocation}
                  onChange={(e) => setProjLocation(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm"
                />
              </label>
              <label className="block text-xs">
                <span className="font-semibold text-[#211936]">Office Days</span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={projOfficeDays}
                  onChange={(e) => setProjOfficeDays(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm"
                />
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#5932D5] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#211936]"
            >
              <PlusCircle className="h-4 w-4" />
              Publish Opportunity to Pehla Qadam
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm lg:col-span-7">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Published Opportunities ({projects.length})
            </h3>
            <div className="max-h-[540px] space-y-2.5 overflow-y-auto pr-1">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#B9A2F4]/35 bg-[#F5F2FC] p-3.5 text-xs"
                >
                  <div>
                    <div className="font-semibold text-[#5932D5]">{p.organisationName}</div>
                    <div className="font-display text-sm font-bold text-[#211936]">{p.title}</div>
                    <div className="text-[#211936]/70">
                      {p.arrangement} · {p.location} · {p.durationWeeks} wks · Min {p.requiredSkillCredits} credits
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-sm font-extrabold text-[#5932D5]">
                      PKR {p.paymentPkr.toLocaleString()}
                    </div>
                    <span className="rounded-full bg-[#F9D84F] px-2 py-0.5 text-[10px] font-bold text-[#211936]">
                      {p.positionsAvailable} openings
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: APPLICATION MANAGEMENT */}
      {adminTab === 'applications' && (
        <div className="space-y-4 rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-[#211936]">
                Youth Applications ({applications.length})
              </h3>
              <p className="text-xs text-[#211936]/70">
                Updating <strong>{youth.fullName}</strong>’s application to <strong>Completed</strong> triggers simulated Hisaab payment and Agla Qadam progression.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {applications.map((app) => {
              const proj = projects.find((p) => p.id === app.projectId);
              const statuses: ApplicationStatus[] = [
                'Applied',
                'Under Review',
                'Shortlisted',
                'Accepted',
                'Rejected',
                'Completed',
              ];

              return (
                <div
                  key={app.id}
                  className="rounded-2xl border border-[#B9A2F4]/40 bg-[#F5F2FC] p-4 text-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-bold text-[#211936]">
                          {app.applicantName} ({app.applicantAge})
                        </span>
                        {app.applicantId === youth.id && (
                          <span className="rounded-full bg-[#F9D84F] px-2 py-0.5 text-[10px] font-bold text-[#211936]">
                            Live Demo Youth Account
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-[#5932D5] font-semibold">
                        Role: {proj?.title} · {proj?.organisationName} (PKR {proj?.paymentPkr.toLocaleString()})
                      </div>
                      <div className="mt-1 text-[#211936]/75">
                        {app.applicantCity} · {app.applicantEducation} · Credits: <strong>{app.applicantCredits}</strong> · Skills: {app.applicantSkills.join(', ')}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {statuses.map((st) => (
                        <button
                          key={st}
                          onClick={() => updateApplicationStatus(app.id, st)}
                          className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                            app.status === st
                              ? 'bg-[#5932D5] text-white shadow-xs'
                              : 'bg-white text-[#211936] ring-1 ring-[#B9A2F4]/50 hover:bg-[#B9A2F4]/30'
                          }`}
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
        </div>
      )}

      {/* TAB 5: PILOT MONITORING & IMPACT MEASUREMENT (3 KPIs) */}
      {adminTab === 'analytics' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 text-xs font-medium text-[#211936]">
            <ShieldCheck className="mr-1.5 inline h-4 w-4 text-[#5932D5]" />
            <strong>Illustrative Demo Data:</strong> All metrics below reflect simulated 100-participant pilot projections combined with live demo interactions (not actual completed pilot outcomes).
          </div>

          {/* 3 Core Pilot KPIs */}
          <div className="grid gap-4 md:grid-cols-3">
            {/* KPI 1 */}
            <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#5932D5]">
                  KPI 1 · First Paid Project Completion
                </span>
                <Users className="h-4 w-4 text-[#5932D5]" />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="font-display text-3xl font-extrabold text-[#211936]">
                  {totalCompletedApps}%
                </span>
                <span className="text-xs font-semibold text-[#211936]/65">
                  {totalCompletedApps} / 100 participants
                </span>
              </div>
              <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#F5F2FC]">
                <div
                  className="h-full rounded-full bg-[#5932D5]"
                  style={{ width: `${kpi1Pct}%` }}
                />
              </div>
              <div className="mt-3 space-y-1 text-xs text-[#211936]/75">
                <div className="flex justify-between">
                  <span>Baseline:</span>
                  <strong>0% (first-time earners)</strong>
                </div>
                <div className="flex justify-between">
                  <span>90-Day Target:</span>
                  <strong className="text-[#5932D5]">60% (60 of 100)</strong>
                </div>
                <div className="flex justify-between">
                  <span>Progress to Target:</span>
                  <strong>{kpi1Pct}%</strong>
                </div>
              </div>
              <div className="mt-3 rounded-xl bg-[#F5F2FC] p-2.5 text-[11px] text-[#211936]/80">
                Measured by: Partner sign-off in <strong>Pehla Qadam</strong>
              </div>
            </div>

            {/* KPI 2 */}
            <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#5932D5]">
                  KPI 2 · Average Earnings
                </span>
                <Coins className="h-4 w-4 text-[#5932D5]" />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="font-display text-3xl font-extrabold text-[#211936]">
                  PKR {avgDemoEarnings.toLocaleString()}
                </span>
                <span className="text-xs font-semibold text-[#211936]/65">
                  per completer
                </span>
              </div>
              <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#F5F2FC]">
                <div
                  className="h-full rounded-full bg-[#F9D84F]"
                  style={{ width: `${kpi2Pct}%` }}
                />
              </div>
              <div className="mt-3 space-y-1 text-xs text-[#211936]/75">
                <div className="flex justify-between">
                  <span>Baseline:</span>
                  <strong>PKR 0</strong>
                </div>
                <div className="flex justify-between">
                  <span>90-Day Target:</span>
                  <strong className="text-[#5932D5]">PKR 15,000</strong>
                </div>
                <div className="flex justify-between">
                  <span>Progress to Target:</span>
                  <strong>{kpi2Pct}%</strong>
                </div>
              </div>
              <div className="mt-3 rounded-xl bg-[#F5F2FC] p-2.5 text-[11px] text-[#211936]/80">
                Measured by: Payments recorded in <strong>Hisaab</strong>
              </div>
            </div>

            {/* KPI 3 */}
            <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#5932D5]">
                  KPI 3 · Women Own-Name Wallets
                </span>
                <Wallet className="h-4 w-4 text-[#5932D5]" />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="font-display text-3xl font-extrabold text-[#5932D5]">
                  {kpi3Value}%
                </span>
                <span className="text-xs font-semibold text-[#211936]/65">
                  64 of 64 pilot women
                </span>
              </div>
              <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#F5F2FC]">
                <div
                  className="h-full rounded-full bg-[#211936]"
                  style={{ width: '100%' }}
                />
              </div>
              <div className="mt-3 space-y-1 text-xs text-[#211936]/75">
                <div className="flex justify-between">
                  <span>National Baseline:</span>
                  <strong>14% (full-service accounts)</strong>
                </div>
                <div className="flex justify-between">
                  <span>90-Day Target:</span>
                  <strong className="text-[#5932D5]">100% of pilot women</strong>
                </div>
                <div className="flex justify-between">
                  <span>Progress to Target:</span>
                  <strong>100%</strong>
                </div>
              </div>
              <div className="mt-3 rounded-xl bg-[#F5F2FC] p-2.5 text-[11px] text-[#211936]/80">
                Measured by: Own-name <strong>Hisaab</strong> wallets opened & paid into
              </div>
            </div>
          </div>

          {/* Pilot Analytics Visual Breakdown */}
          <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Pilot Analytics & Inclusion Breakdown (Illustrative Demo Data)
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {[
                { label: 'Youth Enrolled (100 / 100 target)', pct: 100, val: '100 Youth' },
                { label: 'Female Participation (≥ 60% target)', pct: 64, val: '64% Women' },
                { label: 'Paid Placements Completed', pct: totalCompletedApps, val: `${totalCompletedApps} Placements` },
                { label: 'Repeat-Work / Part-Time Progression', pct: 25, val: '25% Conversion' },
                { label: 'Own-Name Wallet Payments', pct: 100, val: '100% Direct' },
                { label: 'Participant Satisfaction Score', pct: 94, val: '4.7 / 5.0 ★' },
              ].map((bar) => (
                <div key={bar.label} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-[#211936]">
                    <span>{bar.label}</span>
                    <span className="text-[#5932D5]">{bar.val}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F5F2FC]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#5932D5] to-[#B9A2F4]"
                      style={{ width: `${Math.min(100, bar.pct)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
