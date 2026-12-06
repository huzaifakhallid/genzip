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
    <div className="min-h-screen bg-[#F5F2FC] text-[#211936]">
      {/* Subtle Top Bar */}
      <header className="border-b border-[#B9A2F4]/40 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#5932D5] to-[#211936] font-display text-lg font-extrabold text-[#F9D84F] shadow-sm">
              GZ
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-extrabold text-[#211936]">GenZip</span>
                <span className="rounded-full bg-[#F9D84F] px-2.5 py-0.5 text-[11px] font-bold text-[#211936]">
                  Level Up at 18
                </span>
              </div>
              <p className="text-[11px] font-medium text-[#211936]/70">
                DEI Initiative · JazzWorld × FAST-NUCES Islamabad
              </p>
            </div>
          </div>

          <button
            onClick={enterYouth}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#5932D5] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#211936]"
          >
            Explore Demo
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        {/* Hero Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#211936] via-[#342269] to-[#5932D5] p-7 text-white shadow-xl sm:p-10">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9D84F] px-3 py-1 text-xs font-bold text-[#211936]">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive MVP Prototype · Live Demo Mode
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              A safe, paid first step into work for young Pakistanis.
            </h1>
            <p className="text-sm leading-relaxed text-[#B9A2F4] sm:text-base">
              Built for youth aged 18–19, particularly young women, connecting skill-building, vetted paid projects, commute support, own-name wallets, and career progression in one unified ecosystem.
            </p>

            {/* Primary Demo Entry Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={enterYouth}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#F9D84F] px-6 py-3.5 text-sm font-extrabold text-[#211936] shadow-md transition hover:bg-white"
              >
                <User className="h-4 w-4" />
                Explore Demo — Youth Experience
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={enterAdmin}
                className="inline-flex items-center gap-2 rounded-2xl border border-[#B9A2F4]/50 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Building2 className="h-4 w-4 text-[#F9D84F]" />
                Organisation & Admin Dashboard
              </button>
            </div>
          </div>

          {/* Pilot Snapshot Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/15 pt-6 sm:grid-cols-4">
            {[
              { label: 'Pilot Location', value: 'Karachi, Pakistan' },
              { label: 'Target Participants', value: '100 Youth (18–19)' },
              { label: 'Women Inclusion', value: '≥ 60% Young Women' },
              { label: 'Pilot Scope', value: '5 Partners · 90 Days' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white/10 px-3.5 py-2.5">
                <div className="text-[11px] text-[#B9A2F4]">{stat.label}</div>
                <div className="font-display text-sm font-bold text-white sm:text-base">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Two Experience Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <button
            onClick={enterYouth}
            className="group flex flex-col justify-between rounded-2xl border border-[#B9A2F4]/50 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#5932D5] hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F2FC] px-3 py-1 text-xs font-bold text-[#5932D5]">
                  <User className="h-3.5 w-3.5" />
                  Experience 01
                </span>
                <span className="rounded-full bg-[#F9D84F] px-2.5 py-0.5 text-[11px] font-bold text-[#211936]">
                  No Login Required
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[#211936] group-hover:text-[#5932D5]">
                Youth Application (All 5 Core Modules)
              </h2>
              <p className="mt-1.5 text-sm text-[#211936]/75">
                Explore the pre-populated sample youth account: swap skills in Hunar Exchange, check fixed-rule eligibility on 8+ Pehla Qadam projects, track Safar commute allowances, manage Hisaab wallet splits, and unlock Agla Qadam offers.
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#5932D5]">
              Launch Youth App <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </div>
          </button>

          <button
            onClick={enterAdmin}
            className="group flex flex-col justify-between rounded-2xl border border-[#B9A2F4]/50 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#5932D5] hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#211936] px-3 py-1 text-xs font-bold text-[#F9D84F]">
                  <Building2 className="h-3.5 w-3.5" />
                  Experience 02
                </span>
                <span className="rounded-full bg-[#F5F2FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#5932D5]">
                  Partner & JazzWorld View
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[#211936] group-hover:text-[#5932D5]">
                Organisation & Pilot Admin Dashboard
              </h2>
              <p className="mt-1.5 text-sm text-[#211936]/75">
                Manage and verify partner organisations, publish paid 2–6 week projects, review & shortlist/accept/complete youth applications, and inspect the 3-KPI pilot monitoring & impact dashboard.
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#5932D5]">
              Open Organisation & Admin Portal{' '}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </div>
          </button>
        </div>

        {/* 5 Ecosystem Modules Overview */}
        <div className="mt-8 rounded-2xl border border-[#B9A2F4]/40 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Integrated 5-Module Ecosystem
            </h3>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#5932D5]">
              <ShieldCheck className="h-4 w-4" />
              Rule-Based Matching · No AI · Simulated MVP Wallet
            </span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { name: 'Hunar Exchange', desc: 'Peer skill swaps & credits', icon: RefreshCw },
              { name: 'Pehla Qadam', desc: 'Vetted 2–6 wk paid projects', icon: Briefcase },
              { name: 'Agla Qadam', desc: 'Repeat & part-time pathway', icon: TrendingUp },
              { name: 'Safar', desc: 'Transport allowance & filters', icon: Bus },
              { name: 'Hisaab', desc: 'Own-name Spend/Save/Transport', icon: Wallet },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.name}
                  className="rounded-xl border border-[#B9A2F4]/30 bg-[#F5F2FC] p-3.5"
                >
                  <Icon className="h-4 w-4 text-[#5932D5]" />
                  <div className="mt-2 font-display text-sm font-bold text-[#211936]">
                    {m.name}
                  </div>
                  <div className="mt-0.5 text-xs text-[#211936]/70">{m.desc}</div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-[#211936]/65">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#5932D5]" /> Persistent browser storage (localStorage)
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#5932D5]" /> Live sync between Youth & Organisation views
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
