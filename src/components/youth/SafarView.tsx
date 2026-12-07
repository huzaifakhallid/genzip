import React, { useState } from 'react';
import { CheckCircle2, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { SAFAR_RATE_PER_DAY_PKR } from '../../data/mockData';
import {
  Badge,
  Button,
  Card,
  CardHeader,
  ChipGroup,
  HeroStat,
  Notice,
  PageHero,
  TextButton,
} from '../ui';

const FILTERS = ['All', 'Remote', 'Hybrid', 'Daytime', 'Near-home'] as const;
type SafarFilter = (typeof FILTERS)[number];

export function SafarView() {
  const {
    safarJourneys,
    wallet,
    projects,
    markSafarJourneyCompleted,
    setYouthTab,
  } = useGenZip();

  const [filterMode, setFilterMode] = useState<SafarFilter>('All');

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
      <PageHero
        eyebrow="Module 4 · Safar"
        title="Work should be accessible and safe."
        description="Transparent commute support for eligible office-day journeys plus daytime, remote, hybrid, and near-home opportunity filters."
      >
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <HeroStat
            label="Allowance Balance (Pending)"
            value={`PKR ${remainingBalancePkr.toLocaleString()}`}
            highlight
          />
          <HeroStat
            label="Total Allowance Received"
            value={`PKR ${wallet.transportAllowanceReceivedPkr.toLocaleString()}`}
          />
          <HeroStat
            label="Eligible Office-Day Journeys"
            value={`${completedJourneys.length} / ${safarJourneys.length} Done`}
          />
          <HeroStat label="Rate Per Office Day" value={`PKR ${SAFAR_RATE_PER_DAY_PKR}`} highlight />
        </div>
      </PageHero>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Sample Hybrid Karachi Breakdown */}
        <Card className="lg:col-span-5">
          <CardHeader
            title="Hybrid Project Transport Breakdown"
            action={<Badge>Hybrid · Karachi</Badge>}
          />

          <div className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-ink/70">Location</span>
              <span className="font-bold text-ink">Karachi (Gulshan-e-Iqbal)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/70">Working Arrangement</span>
              <span className="font-bold text-primary">Hybrid (Daytime 10 AM – 2 PM)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/70">Eligible Office Days</span>
              <span className="font-bold text-ink">{safarJourneys.length} days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink/70">Allowance per Eligible Day</span>
              <span className="font-bold text-ink">PKR {SAFAR_RATE_PER_DAY_PKR}</span>
            </div>
            <div className="flex justify-between border-t border-primary-soft/30 pt-2.5">
              <span className="font-semibold text-ink">Total Transport Support</span>
              <span className="font-display text-lg font-extrabold text-primary">
                PKR {eligibleTotalPkr.toLocaleString()}
              </span>
            </div>
          </div>

          <Notice className="mt-4">
            MVP Scope Note: Safar calculates transparent transport stipends and daytime/near-home filters. It does not provide live GPS tracking or emergency-response services.
          </Notice>
        </Card>

        {/* Eligible Office-Day Journeys (Interactive Demo Check-Off) */}
        <Card className="lg:col-span-7">
          <CardHeader
            title="Office-Day Journey Allowance History"
            description={`Mark scheduled office-day journeys as completed to release PKR ${SAFAR_RATE_PER_DAY_PKR} to Hisaab.`}
            action={
              <TextButton onClick={() => setYouthTab('hisaab')}>View in Hisaab →</TextButton>
            }
          />

          <div className="mt-3 max-h-[320px] space-y-2 overflow-y-auto pr-1">
            {safarJourneys.map((j) => (
              <div
                key={j.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary-soft/35 bg-canvas px-3.5 py-2.5 text-xs"
              >
                <div>
                  <div className="font-bold text-ink">{j.dayLabel}</div>
                  <div className="text-ink/70">
                    {j.location} · {j.date}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-display font-bold text-primary">PKR {j.amountPkr}</span>
                  {j.status === 'Completed' ? (
                    <Badge tone="ink" size="lg" icon={<CheckCircle2 className="h-3 w-3" />}>
                      Credited
                    </Badge>
                  ) : (
                    <Button size="xs" onClick={() => markSafarJourneyCompleted(j.id)}>
                      Mark Journey Completed
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Commute Accessibility Filters */}
      <Card>
        <CardHeader
          title="Safe Commute Opportunity Filters"
          description="Filter Pehla Qadam roles by remote, hybrid, daytime hours, or near-home locations."
          action={<ChipGroup options={FILTERS} value={filterMode} onChange={setFilterMode} />}
        />

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProjects.slice(0, 4).map((p) => (
            <div key={p.id} className="rounded-xl border border-primary-soft/35 bg-canvas p-3.5 text-xs">
              <div className="flex items-center justify-between">
                <Badge size="xs">{p.arrangement}</Badge>
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              </div>
              <div className="mt-2 font-display text-sm font-bold text-ink">{p.title}</div>
              <div className="mt-1 flex items-center gap-1 text-ink/70">
                <MapPin className="h-3 w-3 text-primary" /> {p.location}
              </div>
              <div className="mt-1 flex items-center gap-1 text-ink/70">
                <Clock className="h-3 w-3 text-primary" /> {p.daytimeWindow}
              </div>
              <TextButton onClick={() => setYouthTab('explore')} className="mt-3">
                Open in Explore →
              </TextButton>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
