import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownLeft, BadgeCheck, Briefcase, Bus, Clock, Info } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { pkr } from '../../lib/format';
import { fadeUp } from '../../lib/motion';
import {
  AnimatedNumber,
  Button,
  Donut,
  Field,
  HeroStat,
  HeroStats,
  LinkButton,
  List,
  MetricCard,
  MetricGrid,
  Page,
  PageHero,
  Panel,
  Row,
  Section,
  Slider,
  Status,
} from '../ui';

// Shown on the navy header band.
const BUCKET_COLOURS = {
  spend: 'bg-white',
  save: 'bg-accent',
  transport: 'bg-glacier',
} as const;
const DONUT_COLOURS = {
  spend: 'stroke-white',
  save: 'stroke-accent',
  transport: 'stroke-glacier',
} as const;

export function HisaabView() {
  const { youth, wallet, updateWalletAllocation, simulateWalletPayout } = useGenZip();

  const [spendPct, setSpendPct] = useState(wallet.allocationPct.spend);
  const [savePct, setSavePct] = useState(wallet.allocationPct.save);
  const transportPct = Math.max(0, 100 - spendPct - savePct);

  const balance = wallet.totalEarningsPkr + wallet.transportAllowanceReceivedPkr;
  const spend = Math.round((wallet.totalEarningsPkr * spendPct) / 100);
  const save = Math.round((wallet.totalEarningsPkr * savePct) / 100);
  const transport = wallet.totalEarningsPkr - spend - save + wallet.transportAllowanceReceivedPkr;

  const changeSpend = (v: number) => {
    const s = Math.min(80, Math.max(10, v));
    const sv = Math.min(savePct, 100 - s);
    setSpendPct(s);
    setSavePct(sv);
    updateWalletAllocation(s, sv, 100 - s - sv);
  };

  const changeSave = (v: number) => {
    const sv = Math.min(100 - spendPct, Math.max(5, v));
    setSavePct(sv);
    updateWalletAllocation(spendPct, sv, 100 - spendPct - sv);
  };

  const resetSplit = () => {
    setSpendPct(50);
    setSavePct(30);
    updateWalletAllocation(50, 30, 20);
  };

  const buckets = [
    { key: 'spend', label: 'Spend', pct: spendPct, amount: spend, note: 'For day-to-day costs' },
    { key: 'save', label: 'Save', pct: savePct, amount: save, note: 'Set aside for later' },
    { key: 'transport', label: 'Transport', pct: transportPct, amount: transport, note: 'Includes Safar allowance' },
  ] as const;

  return (
    <Page>
      <PageHero
        eyebrow="Module 05"
        title="Hisaab"
        urdu="حساب"
        description={`A wallet in ${youth.fullName.split(' ')[0]}'s own name. Earnings are split into Spend, Save and Transport automatically.`}
        aside={
          <Donut
            size={168}
            stroke={14}
            segments={buckets.map((b) => ({ label: b.label, value: b.pct, className: DONUT_COLOURS[b.key] }))}
          >
            <span className="text-[11px] text-on-navy">Balance</span>
            <AnimatedNumber value={balance} format={pkr} className="tabular mt-0.5 text-[17px] font-semibold" />
            {youth.ownNameWalletVerified && (
              <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-accent">
                <BadgeCheck className="h-3 w-3" strokeWidth={2} /> Own name
              </span>
            )}
          </Donut>
        }
        overlap={
          <MetricGrid columns={3}>
            <MetricCard icon={Briefcase} label="Project earnings" value={<AnimatedNumber value={wallet.totalEarningsPkr} format={pkr} />} sub="Paid by partners" />
            <MetricCard icon={Bus} tone="lemon" label="Transport allowance" value={<AnimatedNumber value={wallet.transportAllowanceReceivedPkr} format={pkr} />} sub="From Safar" />
            <MetricCard icon={Clock} label="Pending" value={pkr(wallet.pendingPaymentsPkr)} sub="On its way" />
          </MetricGrid>
        }
      >
        <HeroStats>
          {buckets.map((b) => (
            <HeroStat
              key={b.key}
              label={
                <span className="inline-flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ring-2 ring-ink/80 ${BUCKET_COLOURS[b.key]}`} />
                  {b.label} · <span className="tabular">{b.pct}%</span>
                </span>
              }
              value={<AnimatedNumber value={b.amount} format={pkr} />}
              sub={b.note}
            />
          ))}
        </HeroStats>
      </PageHero>

      <div className="grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Section title="Split" action={<LinkButton onClick={resetSplit}>Reset to 50 / 30 / 20</LinkButton>}>
          <Panel padded className="space-y-6">
            <Field
              label="Spend" value={`${spendPct}%`}
            >
              <Slider value={spendPct} min={10} max={80} onChange={changeSpend} aria-label="Spend percentage" />
            </Field>
            <Field
              label="Save" value={`${savePct}%`}
            >
              <Slider value={savePct} min={5} max={Math.max(5, 100 - spendPct)} onChange={changeSave} aria-label="Save percentage" />
            </Field>
            <div className="flex justify-between text-[13px] text-muted">
              <span>Transport gets the rest</span>
              <span className="tabular font-medium text-ink">{transportPct}%</span>
            </div>

            <div className="border-t border-line pt-5">
              <div className="text-[13px] font-medium text-muted">Try a payout</div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => simulateWalletPayout('Project payout (4 weeks)', 12400, 'Project Payment')}
                >
                  + {pkr(12400)} project
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => simulateWalletPayout('Safar office-day allowance', 400, 'Transport Allowance')}
                >
                  + {pkr(400)} Safar
                </Button>
              </div>
            </div>
          </Panel>
        </Section>

        <Section title="Activity" description={`${wallet.transactions.length} transactions`}>
          <Panel>
            <List className="max-h-[480px] overflow-y-auto">
              {wallet.transactions.map((tx) => (
                <Row
                  key={tx.id}
                  leading={
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-subtle">
                      <ArrowDownLeft className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  }
                  title={tx.title}
                  meta={`${tx.date} · ${tx.type}`}
                  trailing={
                    <div className="flex flex-col items-end gap-1">
                      <span className="tabular text-sm font-medium text-positive">+{pkr(tx.amountPkr)}</span>
                      {tx.status === 'Pending' && <Status tone="warning">Pending</Status>}
                    </div>
                  }
                />
              ))}
            </List>
          </Panel>
        </Section>
      </div>

      <motion.p variants={fadeUp} className="flex gap-2 text-[13px] leading-relaxed text-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
        Hisaab is simulated for this demo. No bank or payment service is connected; JazzCash payouts are proposed for the full
        product.
      </motion.p>
    </Page>
  );
}
