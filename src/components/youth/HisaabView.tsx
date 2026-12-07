import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownLeft, Info } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { pkr } from '../../lib/format';
import { fadeUp } from '../../lib/motion';
import {
  AnimatedNumber,
  Button,
  Field,
  LinkButton,
  List,
  Page,
  PageHeader,
  Panel,
  Row,
  Section,
  Slider,
  SplitBar,
  Stat,
  StatGroup,
  Status,
} from '../ui';

// Shown on the navy balance panel.
const BUCKET_COLOURS = {
  spend: 'bg-white',
  save: 'bg-accent',
  transport: 'bg-glacier',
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
      <PageHeader
        title="Hisaab"
        urdu="حساب"
        description={`A wallet in ${youth.fullName.split(' ')[0]}'s own name. Earnings are split into Spend, Save and Transport automatically.`}
      />

      <motion.div variants={fadeUp}>
        <div className="rounded-xl bg-ink p-5 text-white sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[13px] text-on-navy">
                Balance
                {youth.ownNameWalletVerified && (
                  <span className="inline-flex items-center gap-1.5 text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    Own name verified
                  </span>
                )}
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-[15px] text-on-navy">PKR</span>
                <AnimatedNumber value={balance} className="tabular text-[44px] font-semibold leading-none tracking-[-0.035em]" />
              </div>
              <div className="tabular mt-2 text-[13px] text-on-navy">{pkr(wallet.pendingPaymentsPkr)} on its way</div>
            </div>
          </div>

          <div className="mt-7">
            <SplitBar
              segments={buckets.map((b) => ({ label: b.label, value: b.pct, className: BUCKET_COLOURS[b.key] }))}
            />
            <dl className="mt-4 grid grid-cols-3 gap-4">
              {buckets.map((b) => (
                <div key={b.key}>
                  <dt className="flex items-center gap-2 text-[13px] text-on-navy">
                    <span className={`h-2 w-2 rounded-full ${BUCKET_COLOURS[b.key]}`} />
                    {b.label}
                    <span className="tabular text-on-navy/60">{b.pct}%</span>
                  </dt>
                  <dd className="mt-1">
                    <AnimatedNumber value={b.amount} format={pkr} className="tabular text-[15px] font-semibold sm:text-lg" />
                  </dd>
                  <dd className="mt-0.5 hidden text-[13px] text-on-navy/70 sm:block">{b.note}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </motion.div>

      <motion.div variants={fadeUp}>
        <StatGroup columns={3}>
          <Stat label="Project earnings" value={pkr(wallet.totalEarningsPkr)} />
          <Stat label="Transport allowance" value={pkr(wallet.transportAllowanceReceivedPkr)} />
          <Stat label="Pending" value={pkr(wallet.pendingPaymentsPkr)} className="col-span-2 sm:col-span-1" />
        </StatGroup>
      </motion.div>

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
