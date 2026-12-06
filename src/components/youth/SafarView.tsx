import React, { useState } from 'react';
import {
  Bus,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { SAFAR_RATE_PER_DAY_PKR } from '../../data/mockData';

export function SafarView() {
  const {
    safarJourneys,
    wallet,
    projects,
    markSafarJourneyCompleted,
    setYouthTab,
  } = useGenZip();

  const [filterMode, setFilterMode] = useState<'All' | 'Remote' | 'Hybrid' | 'Daytime' | 'Near-home'>('All');

  const completedJourneys = safarJourneys.filter((j) => j.status === 'Completed');
  const scheduledJourneys = safarJourneys.filter((j) => j.status === 'Scheduled');
  const eligibleTotalPkr = safarJourneys.reduce((acc, j) => acc + j.amountPkr, 0);
  const remainingBalancePkr = scheduledJourneys.reduce((acc, j) => acc + j.amountPkr, 0);

  const filteredProjects = projects.filter((p) => {
    if (filterMode === 'Remote') return p.arrangement === 'Remote';
    if (filterMode === 'Hybrid') return p.arrangement === 'Hybrid';
    if (filterMode === 'Daytime') return Boolean(p.daytimeWindow);
    if (filterMode === 'Near-home')
      return (p.nearHomeArea || '').toLowerCase().includes('gulshan');
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#211936] to-[#5932D5] p-6 text-white shadow-lg">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9D84F] px-3 py-1 text-xs font-bold text-[#211936]">
          Module 4 · Safar
        </span>
        <h2 className="mt-2 font-display text-2xl font-extrabold">
          Work should be accessible and safe.
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-[#B9A2F4]">
          Transparent commute support for eligible office-day journeys plus daytime, remote, hybrid, and near-home opportunity filters.
        </p>

        {/* Overview KPIs */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
            <div className="text-[11px] text-[#B9A2F4]">Allowance Balance (Pending)</div>
            <div className="mt-0.5 font-display text-xl font-extrabold text-[#F9D84F]">
              PKR {remainingBalancePkr.toLocaleString()}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
            <div className="text-[11px] text-[#B9A2F4]">Total Allowance Received</div>
            <div className="mt-0.5 font-display text-xl font-extrabold text-white">
              PKR {wallet.transportAllowanceReceivedPkr.toLocaleString()}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
            <div className="text-[11px] text-[#B9A2F4]">Eligible Office-Day Journeys</div>
            <div className="mt-0.5 font-display text-xl font-extrabold text-white">
              {completedJourneys.length} / {safarJourneys.length} Done
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
            <div className="text-[11px] text-[#B9A2F4]">Rate Per Office Day</div>
            <div className="mt-0.5 font-display text-xl font-extrabold text-[#F9D84F]">
              PKR {SAFAR_RATE_PER_DAY_PKR}
            </div>
          </div>
        </div>
      </div>

      {/* Sample Hybrid Karachi Breakdown Card */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm lg:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Hybrid Project Transport Breakdown
            </h3>
            <span className="rounded-full bg-[#F9D84F] px-2.5 py-0.5 text-[11px] font-bold text-[#211936]">
              Hybrid · Karachi
            </span>
          </div>

          <div className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-[#211936]/70">Location</span>
              <span className="font-bold text-[#211936]">Karachi (Gulshan-e-Iqbal)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#211936]/70">Working Arrangement</span>
              <span className="font-bold text-[#5932D5]">Hybrid (Daytime 10 AM – 2 PM)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#211936]/70">Eligible Office Days</span>
              <span className="font-bold text-[#211936]">{safarJourneys.length} days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#211936]/70">Allowance per Eligible Day</span>
              <span className="font-bold text-[#211936]">PKR {SAFAR_RATE_PER_DAY_PKR}</span>
            </div>
            <div className="flex justify-between border-t border-[#B9A2F4]/30 pt-2.5">
              <span className="font-semibold text-[#211936]">Total Transport Support</span>
              <span className="font-display text-lg font-extrabold text-[#5932D5]">
                PKR {eligibleTotalPkr.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#F5F2FC] p-3 text-xs text-[#211936]/80">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#5932D5]" />
            <span>
              MVP Scope Note: Safar calculates transparent transport stipends and daytime/near-home filters. It does not provide live GPS tracking or emergency-response services.
            </span>
          </div>
        </div>

        {/* Eligible Office-Day Journeys (Interactive Demo Check-Off) */}
        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-[#211936]">
                Office-Day Journey Allowance History
              </h3>
              <p className="text-xs text-[#211936]/65">
                Mark scheduled office-day journeys as completed to release PKR 400 to Hisaab.
              </p>
            </div>
            <button
              onClick={() => setYouthTab('hisaab')}
              className="text-xs font-bold text-[#5932D5] hover:underline"
            >
              View in Hisaab →
            </button>
          </div>

          <div className="mt-3 max-h-[320px] space-y-2 overflow-y-auto pr-1">
            {safarJourneys.map((j) => (
              <div
                key={j.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#B9A2F4]/35 bg-[#F5F2FC] px-3.5 py-2.5 text-xs"
              >
                <div>
                  <div className="font-bold text-[#211936]">{j.dayLabel}</div>
                  <div className="text-[#211936]/70">
                    {j.location} · {j.date}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-display font-bold text-[#5932D5]">
                    PKR {j.amountPkr}
                  </span>
                  {j.status === 'Completed' ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#211936] px-2.5 py-1 text-[11px] font-bold text-[#F9D84F]">
                      <CheckCircle2 className="h-3 w-3" /> Credited
                    </span>
                  ) : (
                    <button
                      onClick={() => markSafarJourneyCompleted(j.id)}
                      className="rounded-xl bg-[#5932D5] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#211936]"
                    >
                      Mark Journey Completed
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Commute Accessibility Filters */}
      <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-[#211936]">
              Safe Commute Opportunity Filters
            </h3>
            <p className="text-xs text-[#211936]/65">
              Filter Pehla Qadam roles by remote, hybrid, daytime hours, or near-home locations.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'Remote', 'Hybrid', 'Daytime', 'Near-home'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setFilterMode(mode)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filterMode === mode
                    ? 'bg-[#5932D5] text-white'
                    : 'bg-[#F5F2FC] text-[#211936] hover:bg-[#B9A2F4]/35'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProjects.slice(0, 4).map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-[#B9A2F4]/35 bg-[#F5F2FC] p-3.5 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#F9D84F] px-2 py-0.5 text-[10px] font-bold text-[#211936]">
                  {p.arrangement}
                </span>
                <ShieldCheck className="h-3.5 w-3.5 text-[#5932D5]" />
              </div>
              <div className="mt-2 font-display text-sm font-bold text-[#211936]">{p.title}</div>
              <div className="mt-1 flex items-center gap-1 text-[#211936]/70">
                <MapPin className="h-3 w-3 text-[#5932D5]" /> {p.location}
              </div>
              <div className="mt-1 flex items-center gap-1 text-[#211936]/70">
                <Clock className="h-3 w-3 text-[#5932D5]" /> {p.daytimeWindow}
              </div>
              <button
                onClick={() => setYouthTab('explore')}
                className="mt-3 font-bold text-[#5932D5] hover:underline"
              >
                Open in Explore →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
