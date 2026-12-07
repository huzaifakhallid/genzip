import React from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Bus,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  User,
  Wallet,
} from 'lucide-react';
import { useGenZip } from '../context/GenZipContext';
import { Badge, BrandMark, Button, Card, CardHeader, HeroSurface } from './ui';

const PILOT_STATS = [
  { label: 'Pilot Location', value: 'Karachi, Pakistan' },
  { label: 'Target Participants', value: '100 Youth (18–19)' },
  { label: 'Women Inclusion', value: '≥ 60% Young Women' },
  { label: 'Pilot Scope', value: '5 Partners · 90 Days' },
];

const MODULES = [
  { name: 'Hunar Exchange', desc: 'Peer skill swaps & credits', icon: RefreshCw },
  { name: 'Pehla Qadam', desc: 'Vetted 2–6 wk paid projects', icon: Briefcase },
  { name: 'Agla Qadam', desc: 'Repeat & part-time pathway', icon: TrendingUp },
  { name: 'Safar', desc: 'Transport allowance & filters', icon: Bus },
  { name: 'Hisaab', desc: 'Own-name Spend/Save/Transport', icon: Wallet },
];

interface ExperienceCardProps {
  onClick: () => void;
  eyebrow: React.ReactNode;
  tag: React.ReactNode;
  title: string;
  description: string;
  cta: string;
}

/** One of the two large "choose an experience" cards. */
function ExperienceCard({ onClick, eyebrow, tag, title, description, cta }: ExperienceCardProps) {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col justify-between rounded-2xl border border-primary-soft/50 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
    >
      <div>
        <div className="flex items-center justify-between">
          {eyebrow}
          {tag}
        </div>
        <h2 className="mt-4 font-display text-xl font-bold text-ink group-hover:text-primary">{title}</h2>
        <p className="mt-1.5 text-sm text-ink/75">{description}</p>
      </div>
      <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
        {cta} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </div>
    </button>
  );
}

export function WelcomeDemoScreen() {
  const { setMode, setYouthTab, setAdminTab } = useGenZip();

  const enterYouth = () => {
    setYouthTab('home');
    setMode('youth');
  };

  const enterAdmin = () => {
    setAdminTab('overview');
    setMode('admin');
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Subtle Top Bar */}
      <header className="border-b border-primary-soft/40 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-3">
            <BrandMark />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-extrabold text-ink">GenZip</span>
                <Badge>Level Up at 18</Badge>
              </div>
              <p className="text-[11px] font-medium text-ink/70">
                DEI Initiative · JazzWorld × FAST-NUCES Islamabad
              </p>
            </div>
          </div>

          <Button
            className="shadow-sm"
            onClick={enterYouth}
            trailingIcon={<ArrowRight className="h-3.5 w-3.5" />}
          >
            Explore Demo
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        {/* Hero Card */}
        <HeroSurface tone="deep" size="lg">
          <div className="max-w-3xl space-y-4">
            <Badge size="lg" icon={<Sparkles className="h-3.5 w-3.5" />}>
              Interactive MVP Prototype · Live Demo Mode
            </Badge>
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              A safe, paid first step into work for young Pakistanis.
            </h1>
            <p className="text-sm leading-relaxed text-primary-soft sm:text-base">
              Built for youth aged 18–19, particularly young women, connecting skill-building, vetted paid projects, commute support, own-name wallets, and career progression in one unified ecosystem.
            </p>

            {/* Primary Demo Entry Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="accent"
                size="lg"
                className="shadow-md"
                onClick={enterYouth}
                icon={<User className="h-4 w-4" />}
                trailingIcon={<ArrowRight className="h-4 w-4" />}
              >
                Explore Demo — Youth Experience
              </Button>
              <button
                onClick={enterAdmin}
                className="inline-flex items-center gap-2 rounded-2xl border border-primary-soft/50 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Building2 className="h-4 w-4 text-accent" />
                Organisation & Admin Dashboard
              </button>
            </div>
          </div>

          {/* Pilot Snapshot Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/15 pt-6 sm:grid-cols-4">
            {PILOT_STATS.map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white/10 px-3.5 py-2.5">
                <div className="text-[11px] text-primary-soft">{stat.label}</div>
                <div className="font-display text-sm font-bold text-white sm:text-base">{stat.value}</div>
              </div>
            ))}
          </div>
        </HeroSurface>

        {/* Two Experience Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <ExperienceCard
            onClick={enterYouth}
            eyebrow={
              <Badge tone="brand" size="lg" icon={<User className="h-3.5 w-3.5" />}>
                Experience 01
              </Badge>
            }
            tag={<Badge>No Login Required</Badge>}
            title="Youth Application (All 5 Core Modules)"
            description="Explore the pre-populated sample youth account: swap skills in Hunar Exchange, check fixed-rule eligibility on 8+ Pehla Qadam projects, track Safar commute allowances, manage Hisaab wallet splits, and unlock Agla Qadam offers."
            cta="Launch Youth App"
          />
          <ExperienceCard
            onClick={enterAdmin}
            eyebrow={
              <Badge tone="ink" size="lg" icon={<Building2 className="h-3.5 w-3.5" />}>
                Experience 02
              </Badge>
            }
            tag={<Badge tone="brand">Partner & JazzWorld View</Badge>}
            title="Organisation & Pilot Admin Dashboard"
            description="Manage and verify partner organisations, publish paid 2–6 week projects, review & shortlist/accept/complete youth applications, and inspect the 3-KPI pilot monitoring & impact dashboard."
            cta="Open Organisation & Admin Portal"
          />
        </div>

        {/* 5 Ecosystem Modules Overview */}
        <Card padding="lg" className="mt-8">
          <CardHeader
            title="Integrated 5-Module Ecosystem"
            action={
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                <ShieldCheck className="h-4 w-4" />
                Rule-Based Matching · No AI · Simulated MVP Wallet
              </span>
            }
          />
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {MODULES.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.name} className="rounded-xl border border-primary-soft/30 bg-canvas p-3.5">
                  <Icon className="h-4 w-4 text-primary" />
                  <div className="mt-2 font-display text-sm font-bold text-ink">{m.name}</div>
                  <div className="mt-0.5 text-xs text-ink/70">{m.desc}</div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-ink/65">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Persistent browser storage (localStorage)
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Live sync between Youth & Organisation views
            </span>
          </div>
        </Card>
      </main>
    </div>
  );
}
