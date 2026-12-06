import React from 'react';
import {
  Award,
  Bell,
  Briefcase,
  Bus,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { evaluateFixedEligibility } from '../../data/mockData';

export function YouthHomeView() {
  const {
    youth,
    projects,
    applications,
    wallet,
    notifications,
    setYouthTab,
    markAllNotificationsRead,
  } = useGenZip();

  const myApps = applications.filter((a) => a.applicantId === youth.id);
  const completedCount = myApps.filter((a) => a.status === 'Completed').length;
  const activeAppsCount = myApps.filter((a) =>
    ['Applied', 'Under Review', 'Shortlisted', 'Accepted'].includes(a.status)
  ).length;

  const totalWalletBalance =
    wallet.totalEarningsPkr + wallet.transportAllowanceReceivedPkr;

  const recommendedProjects = projects
    .filter((p) => {
      const evalRes = evaluateFixedEligibility(p, youth);
      const alreadyApplied = myApps.some((a) => a.projectId === p.id);
      return evalRes.eligible && !alreadyApplied;
    })
    .slice(0, 3);

  const fallbackProjects =
    recommendedProjects.length > 0 ? recommendedProjects : projects.slice(0, 3);

  const progressStage =
    completedCount >= 2 ? 'Repeat Projects' : completedCount === 1 ? 'Verified Experience' : 'First Project';

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#211936] via-[#35216E] to-[#5932D5] p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setYouthTab('profile')}
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F9D84F] font-display text-lg font-extrabold text-[#211936] shadow-md transition hover:scale-105"
              title="Open Profile & Settings"
            >
              {youth.avatarInitials}
            </button>
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#F9D84F]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Youth Account · {youth.city}
              </div>
              <h2 className="mt-1 font-display text-xl font-extrabold sm:text-2xl">
                Welcome back, {youth.fullName}
              </h2>
              <p className="text-xs text-[#B9A2F4] sm:text-sm">
                Age {youth.age} · {youth.education} · {youth.preferredArrangement} Preference
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setYouthTab('hisaab')}
              className="rounded-2xl bg-white/10 px-4 py-2.5 text-right ring-1 ring-[#B9A2F4]/30 backdrop-blur-sm transition hover:bg-white/20"
            >
              <div className="text-[11px] uppercase tracking-wider text-[#B9A2F4]">
                Hisaab Balance (Own Name)
              </div>
              <div className="font-display text-xl font-extrabold text-[#F9D84F]">
                PKR {totalWalletBalance.toLocaleString()}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Overview Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <button
          onClick={() => setYouthTab('hunar')}
          className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 text-left shadow-sm transition hover:border-[#5932D5]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#211936]/65">Skill Credits</span>
            <RefreshCw className="h-4 w-4 text-[#5932D5]" />
          </div>
          <div className="mt-2 font-display text-2xl font-extrabold text-[#211936]">
            {youth.creditsAvailable}
          </div>
          <div className="mt-1 text-[11px] font-semibold text-[#5932D5]">
            {youth.creditsEarnedTotal} earned total →
          </div>
        </button>

        <button
          onClick={() => setYouthTab('explore')}
          className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 text-left shadow-sm transition hover:border-[#5932D5]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#211936]/65">Available Projects</span>
            <Briefcase className="h-4 w-4 text-[#5932D5]" />
          </div>
          <div className="mt-2 font-display text-2xl font-extrabold text-[#211936]">
            {projects.length}
          </div>
          <div className="mt-1 text-[11px] font-semibold text-[#5932D5]">
            2–6 week paid roles →
          </div>
        </button>

        <button
          onClick={() => setYouthTab('explore')}
          className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 text-left shadow-sm transition hover:border-[#5932D5]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#211936]/65">Active Applications</span>
            <CheckCircle2 className="h-4 w-4 text-[#5932D5]" />
          </div>
          <div className="mt-2 font-display text-2xl font-extrabold text-[#211936]">
            {activeAppsCount}
          </div>
          <div className="mt-1 text-[11px] font-semibold text-[#5932D5]">
            {completedCount} completed →
          </div>
        </button>

        <button
          onClick={() => setYouthTab('hisaab')}
          className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 text-left shadow-sm transition hover:border-[#5932D5]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#211936]/65">Wallet Balance</span>
            <Wallet className="h-4 w-4 text-[#5932D5]" />
          </div>
          <div className="mt-2 font-display text-2xl font-extrabold text-[#5932D5]">
            PKR {totalWalletBalance.toLocaleString()}
          </div>
          <div className="mt-1 text-[11px] font-semibold text-[#211936]/70">
            Spend · Save · Transport →
          </div>
        </button>
      </div>

      {/* Quick Access to All 5 Modules */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-[#211936]">
            Quick Access — GenZip Modules
          </h3>
          <span className="text-xs font-medium text-[#211936]/60">
            All 5 modules connected
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {[
            {
              tab: 'hunar' as const,
              title: 'Hunar Exchange',
              subtitle: 'Skill swaps & credits',
              icon: RefreshCw,
              highlight: `${youth.creditsAvailable} Credits`,
            },
            {
              tab: 'explore' as const,
              title: 'Pehla Qadam',
              subtitle: 'Paid 2–6 wk projects',
              icon: Briefcase,
              highlight: `${projects.length} Open`,
            },
            {
              tab: 'journey' as const,
              title: 'Agla Qadam',
              subtitle: 'Career progression',
              icon: TrendingUp,
              highlight: progressStage,
            },
            {
              tab: 'safar' as const,
              title: 'Safar',
              subtitle: 'Commute allowance',
              icon: Bus,
              highlight: 'PKR 400/day',
            },
            {
              tab: 'hisaab' as const,
              title: 'Hisaab',
              subtitle: 'Own-name wallet',
              icon: Wallet,
              highlight: '50 / 30 / 20',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.tab}
                onClick={() => setYouthTab(item.tab)}
                className="group flex flex-col justify-between rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#5932D5] hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F5F2FC] text-[#5932D5] group-hover:bg-[#5932D5] group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="rounded-full bg-[#F9D84F] px-2 py-0.5 text-[10px] font-bold text-[#211936]">
                    {item.highlight}
                  </span>
                </div>
                <div className="mt-3">
                  <div className="font-display text-sm font-bold text-[#211936]">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-[#211936]/65">{item.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* My Progress & Announcements */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* My Progress */}
        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm lg:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#211936]">My Progress</h3>
            <button
              onClick={() => setYouthTab('journey')}
              className="text-xs font-semibold text-[#5932D5] hover:underline"
            >
              View Pathway →
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#F5F2FC] p-3">
              <div className="text-[11px] text-[#211936]/65">Skills Acquired</div>
              <div className="mt-0.5 font-display text-xl font-extrabold text-[#211936]">
                {youth.skillsAcquired.length}
              </div>
            </div>
            <div className="rounded-xl bg-[#F5F2FC] p-3">
              <div className="text-[11px] text-[#211936]/65">Credits Earned</div>
              <div className="mt-0.5 font-display text-xl font-extrabold text-[#5932D5]">
                {youth.creditsEarnedTotal}
              </div>
            </div>
            <div className="rounded-xl bg-[#F5F2FC] p-3">
              <div className="text-[11px] text-[#211936]/65">Projects Completed</div>
              <div className="mt-0.5 font-display text-xl font-extrabold text-[#211936]">
                {completedCount}
              </div>
            </div>
            <div className="rounded-xl bg-[#211936] p-3 text-white">
              <div className="text-[11px] text-[#B9A2F4]">Career Stage</div>
              <div className="mt-0.5 font-display text-sm font-bold text-[#F9D84F]">
                {progressStage}
              </div>
            </div>
          </div>

          {/* Progression Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs font-semibold text-[#211936]">
              <span>Pathway Progress</span>
              <span className="text-[#5932D5]">{completedCount > 0 ? '60%' : '25%'}</span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#F5F2FC]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#5932D5] to-[#B9A2F4]"
                style={{ width: completedCount >= 2 ? '85%' : completedCount === 1 ? '60%' : '25%' }}
              />
            </div>
          </div>
        </div>

        {/* Announcements */}
        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#5932D5]" />
              <h3 className="font-display text-base font-bold text-[#211936]">
                Announcements & Activity Updates
              </h3>
            </div>
            <button
              onClick={markAllNotificationsRead}
              className="text-xs font-semibold text-[#5932D5] hover:underline"
            >
              Mark all read
            </button>
          </div>
          <div className="mt-3 space-y-2.5">
            {notifications.slice(0, 4).map((notif) => (
              <div
                key={notif.id}
                className={`flex items-start justify-between gap-3 rounded-xl border p-3 text-xs ${
                  notif.read
                    ? 'border-[#B9A2F4]/25 bg-[#F5F2FC]/60'
                    : 'border-[#5932D5]/40 bg-[#F5F2FC]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                      notif.read ? 'bg-[#B9A2F4]' : 'bg-[#5932D5]'
                    }`}
                  />
                  <div>
                    <div className="font-bold text-[#211936]">{notif.title}</div>
                    <p className="mt-0.5 text-[#211936]/75">{notif.message}</p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-[#211936]/55">
                  {notif.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Explore Opportunities (Rule-Matched Recommendations, NO AI) */}
      <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-bold text-[#211936]">
              Explore Eligible Opportunities (Fixed-Rule Match · No AI)
            </h3>
            <p className="text-xs text-[#211936]/65">
              Matched strictly by your skill credits ({youth.creditsAvailable}), skills, Karachi location, and {youth.availableHoursPerWeek} hrs/wk availability.
            </p>
          </div>
          <button
            onClick={() => setYouthTab('explore')}
            className="inline-flex items-center gap-1 rounded-xl bg-[#5932D5] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#211936]"
          >
            Browse All {projects.length} Projects <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {fallbackProjects.map((proj) => (
            <div
              key={proj.id}
              className="flex flex-col justify-between rounded-2xl border border-[#B9A2F4]/40 bg-[#F5F2FC]/60 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5932D5]">
                    <Award className="h-3.5 w-3.5" />
                    {proj.organisationName}
                  </span>
                  <span className="rounded-full bg-[#F9D84F] px-2 py-0.5 text-[10px] font-bold text-[#211936]">
                    {proj.arrangement}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-sm font-bold text-[#211936]">
                  {proj.title}
                </h4>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-[#211936]/75">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-[#5932D5]" /> {proj.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-[#5932D5]" /> {proj.durationWeeks} wks
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#B9A2F4]/30 pt-3">
                <span className="font-display text-sm font-extrabold text-[#5932D5]">
                  PKR {proj.paymentPkr.toLocaleString()}
                </span>
                <button
                  onClick={() => setYouthTab('explore')}
                  className="text-xs font-bold text-[#211936] hover:text-[#5932D5]"
                >
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
