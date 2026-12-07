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
import {
  Badge,
  Button,
  Card,
  CardHeader,
  HeroSurface,
  ProgressBar,
  StatCard,
  TextButton,
  cardClass,
  cx,
} from '../ui';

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
  const progressPct = completedCount >= 2 ? 85 : completedCount === 1 ? 60 : 25;

  const modules = [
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
      highlight: `${wallet.allocationPct.spend} / ${wallet.allocationPct.save} / ${wallet.allocationPct.transport}`,
    },
  ];

  const progressStats = [
    { label: 'Skills Acquired', value: youth.skillsAcquired.length, tone: 'text-ink' },
    { label: 'Credits Earned', value: youth.creditsEarnedTotal, tone: 'text-primary' },
    { label: 'Projects Completed', value: completedCount, tone: 'text-ink' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <HeroSurface tone="deep">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setYouthTab('profile')}
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent font-display text-lg font-extrabold text-ink shadow-md transition hover:scale-105"
              title="Open Profile & Settings"
            >
              {youth.avatarInitials}
            </button>
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                <ShieldCheck className="h-3.5 w-3.5" />
                Verified Youth Account · {youth.city}
              </div>
              <h2 className="mt-1 font-display text-xl font-extrabold sm:text-2xl">
                Welcome back, {youth.fullName}
              </h2>
              <p className="text-xs text-primary-soft sm:text-sm">
                Age {youth.age} · {youth.education} · {youth.preferredArrangement} Preference
              </p>
            </div>
          </div>

          <button
            onClick={() => setYouthTab('hisaab')}
            className="rounded-2xl bg-white/10 px-4 py-2.5 text-right ring-1 ring-primary-soft/30 backdrop-blur-sm transition hover:bg-white/20"
          >
            <div className="text-[11px] uppercase tracking-wider text-primary-soft">
              Hisaab Balance (Own Name)
            </div>
            <div className="font-display text-xl font-extrabold text-accent">
              PKR {totalWalletBalance.toLocaleString()}
            </div>
          </button>
        </div>
      </HeroSurface>

      {/* Quick Overview Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          label="Skill Credits"
          icon={<RefreshCw className="h-4 w-4 text-primary" />}
          value={youth.creditsAvailable}
          sub={`${youth.creditsEarnedTotal} earned total →`}
          onClick={() => setYouthTab('hunar')}
        />
        <StatCard
          label="Available Projects"
          icon={<Briefcase className="h-4 w-4 text-primary" />}
          value={projects.length}
          sub="2–6 week paid roles →"
          onClick={() => setYouthTab('explore')}
        />
        <StatCard
          label="Active Applications"
          icon={<CheckCircle2 className="h-4 w-4 text-primary" />}
          value={activeAppsCount}
          sub={`${completedCount} completed →`}
          onClick={() => setYouthTab('explore')}
        />
        <StatCard
          label="Wallet Balance"
          icon={<Wallet className="h-4 w-4 text-primary" />}
          value={`PKR ${totalWalletBalance.toLocaleString()}`}
          valueClassName="text-primary"
          sub="Spend · Save · Transport →"
          subClassName="text-ink/70"
          onClick={() => setYouthTab('hisaab')}
        />
      </div>

      {/* Quick Access to All 5 Modules */}
      <div>
        <CardHeader
          className="mb-3"
          title="Quick Access — GenZip Modules"
          action={<span className="text-xs font-medium text-ink/60">All 5 modules connected</span>}
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {modules.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.tab}
                onClick={() => setYouthTab(item.tab)}
                className={cx(
                  cardClass({ padding: 'sm', interactive: true }),
                  'group flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-md'
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-canvas text-primary group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                  <Badge size="xs">{item.highlight}</Badge>
                </div>
                <div className="mt-3">
                  <div className="font-display text-sm font-bold text-ink">{item.title}</div>
                  <div className="text-[11px] text-ink/65">{item.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* My Progress & Announcements */}
      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader
            title="My Progress"
            action={<TextButton onClick={() => setYouthTab('journey')}>View Pathway →</TextButton>}
          />

          <div className="mt-4 grid grid-cols-2 gap-3">
            {progressStats.map((s) => (
              <div key={s.label} className="rounded-xl bg-canvas p-3">
                <div className="text-[11px] text-ink/65">{s.label}</div>
                <div className={cx('mt-0.5 font-display text-xl font-extrabold', s.tone)}>{s.value}</div>
              </div>
            ))}
            <div className="rounded-xl bg-ink p-3 text-white">
              <div className="text-[11px] text-primary-soft">Career Stage</div>
              <div className="mt-0.5 font-display text-sm font-bold text-accent">{progressStage}</div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-xs font-semibold text-ink">
              <span>Pathway Progress</span>
              <span className="text-primary">{progressPct}%</span>
            </div>
            <ProgressBar value={progressPct} className="mt-1.5" />
          </div>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader
            icon={<Bell className="h-4 w-4 text-primary" />}
            title="Announcements & Activity Updates"
            action={<TextButton onClick={markAllNotificationsRead}>Mark all read</TextButton>}
          />
          <div className="mt-3 space-y-2.5">
            {notifications.slice(0, 4).map((notif) => (
              <div
                key={notif.id}
                className={cx(
                  'flex items-start justify-between gap-3 rounded-xl border p-3 text-xs',
                  notif.read ? 'border-primary-soft/25 bg-canvas/60' : 'border-primary/40 bg-canvas'
                )}
              >
                <div className="flex items-start gap-2.5">
                  <span
                    className={cx(
                      'mt-1 h-2 w-2 shrink-0 rounded-full',
                      notif.read ? 'bg-primary-soft' : 'bg-primary'
                    )}
                  />
                  <div>
                    <div className="font-bold text-ink">{notif.title}</div>
                    <p className="mt-0.5 text-ink/75">{notif.message}</p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-ink/55">{notif.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Explore Opportunities (Rule-Matched Recommendations, NO AI) */}
      <Card>
        <CardHeader
          title="Explore Eligible Opportunities (Fixed-Rule Match · No AI)"
          description={`Matched strictly by your skill credits (${youth.creditsAvailable}), skills, Karachi location, and ${youth.availableHoursPerWeek} hrs/wk availability.`}
          action={
            <Button
              onClick={() => setYouthTab('explore')}
              trailingIcon={<ChevronRight className="h-3.5 w-3.5" />}
            >
              Browse All {projects.length} Projects
            </Button>
          }
        />

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {fallbackProjects.map((proj) => (
            <div
              key={proj.id}
              className="flex flex-col justify-between rounded-2xl border border-primary-soft/40 bg-canvas/60 p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <Award className="h-3.5 w-3.5" />
                    {proj.organisationName}
                  </span>
                  <Badge size="xs">{proj.arrangement}</Badge>
                </div>
                <h4 className="mt-2 font-display text-sm font-bold text-ink">{proj.title}</h4>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-ink/75">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-primary" /> {proj.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-primary" /> {proj.durationWeeks} wks
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-primary-soft/30 pt-3">
                <span className="font-display text-sm font-extrabold text-primary">
                  PKR {proj.paymentPkr.toLocaleString()}
                </span>
                <button
                  onClick={() => setYouthTab('explore')}
                  className="text-xs font-bold text-ink hover:text-primary"
                >
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
