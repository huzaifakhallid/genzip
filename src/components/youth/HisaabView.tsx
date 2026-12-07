import React, { useState } from 'react';
import { ArrowDownLeft, Bus, PiggyBank, PlusCircle, ShoppingBag, Wallet } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import {
  Badge,
  BadgeTone,
  Button,
  Card,
  CardHeader,
  HeroAside,
  HeroStat,
  Notice,
  PageHero,
  RangeInput,
  TextButton,
} from '../ui';

interface BucketCardProps {
  icon: React.ReactNode;
  label: string;
  pctLabel: string;
  pctTone: BadgeTone;
  amountPkr: number;
  highlight?: boolean;
  children: React.ReactNode;
}

/** One of the three Spend / Save / Transport balance cards. */
function BucketCard({ icon, label, pctLabel, pctTone, amountPkr, highlight, children }: BucketCardProps) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-primary">
          {icon} {label}
        </span>
        <Badge tone={pctTone} size="md">
          {pctLabel}
        </Badge>
      </div>
      <div
        className={`mt-3 font-display text-2xl font-extrabold ${highlight ? 'text-primary' : 'text-ink'}`}
      >
        PKR {amountPkr.toLocaleString()}
      </div>
      <p className="mt-1 text-xs text-ink/70">{children}</p>
    </Card>
  );
}

export function HisaabView() {
  const { youth, wallet, updateWalletAllocation, simulateWalletPayout } = useGenZip();

  const [spendPct, setSpendPct] = useState(wallet.allocationPct.spend);
  const [savePct, setSavePct] = useState(wallet.allocationPct.save);
  const transportPct = Math.max(0, 100 - spendPct - savePct);

  // Dynamically compute Spend, Save, Transport balances from live allocation percentages
  const totalWalletBalance =
    wallet.totalEarningsPkr + wallet.transportAllowanceReceivedPkr;

  const spendBalance = Math.round((wallet.totalEarningsPkr * spendPct) / 100);
  const saveBalance = Math.round((wallet.totalEarningsPkr * savePct) / 100);
  const transportFromEarnings =
    wallet.totalEarningsPkr - spendBalance - saveBalance;
  const transportBalance =
    transportFromEarnings + wallet.transportAllowanceReceivedPkr;

  const handleSpendChange = (val: number) => {
    const clampedSpend = Math.min(80, Math.max(10, val));
    const maxSave = 100 - clampedSpend;
    const nextSave = Math.min(savePct, maxSave);
    setSpendPct(clampedSpend);
    setSavePct(nextSave);
    updateWalletAllocation(clampedSpend, nextSave, 100 - clampedSpend - nextSave);
  };

  const handleSaveChange = (val: number) => {
    const maxSave = 100 - spendPct;
    const clampedSave = Math.min(maxSave, Math.max(5, val));
    setSavePct(clampedSave);
    updateWalletAllocation(spendPct, clampedSave, 100 - spendPct - clampedSave);
  };

  const resetExampleSplit = () => {
    setSpendPct(50);
    setSavePct(30);
    updateWalletAllocation(50, 30, 20);
  };

  return (
    <div className="space-y-6">
      <PageHero
        tone="deep"
        eyebrow="Module 5 · Hisaab · Simulated Youth Wallet"
        title="Your money. Your control."
        description={
          <>
            Own-name wallet for <strong>{youth.fullName}</strong> · Independent personal earnings management.
          </>
        }
        aside={
          <HeroAside
            size="lg"
            label="Total Wallet Balance"
            value={`PKR ${totalWalletBalance.toLocaleString()}`}
          />
        }
      >
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <HeroStat
            size="md"
            label="Total Project Earnings"
            value={`PKR ${wallet.totalEarningsPkr.toLocaleString()}`}
          />
          <HeroStat
            size="md"
            label="Monthly Income (Dec)"
            value={`PKR ${totalWalletBalance.toLocaleString()}`}
          />
          <HeroStat
            size="md"
            highlight
            label="Transport Allowance"
            value={`PKR ${wallet.transportAllowanceReceivedPkr.toLocaleString()}`}
          />
          <HeroStat
            size="md"
            label="Pending Payments"
            value={`PKR ${wallet.pendingPaymentsPkr.toLocaleString()}`}
          />
        </div>
      </PageHero>

      {/* Three Wallet Categories: SPEND / SAVE / TRANSPORT */}
      <div className="grid gap-4 md:grid-cols-3">
        <BucketCard
          icon={<ShoppingBag className="h-4 w-4" />}
          label="1. SPEND"
          pctLabel={`${spendPct}%`}
          pctTone="neutral"
          amountPkr={spendBalance}
        >
          Available for everyday personal and household expenses.
        </BucketCard>
        <BucketCard
          icon={<PiggyBank className="h-4 w-4" />}
          label="2. SAVE"
          pctLabel={`${savePct}%`}
          pctTone="accent"
          amountPkr={saveBalance}
        >
          Reserved for personal savings goals and future courses.
        </BucketCard>
        <BucketCard
          icon={<Bus className="h-4 w-4" />}
          label="3. TRANSPORT"
          pctLabel={`${transportPct}% + Safar`}
          pctTone="soft"
          amountPkr={transportBalance}
          highlight
        >
          Dedicated commuting reserve (includes PKR {wallet.transportAllowanceReceivedPkr.toLocaleString()} Safar support).
        </BucketCard>
      </div>

      {/* Dynamic Allocation Adjuster + Simulated Payout Demo Controls */}
      <div className="grid gap-5 lg:grid-cols-12">
        <Card className="space-y-4 lg:col-span-5">
          <CardHeader
            title="Adjust Allocation Splits"
            action={<TextButton onClick={resetExampleSplit}>Reset 50 / 30 / 20</TextButton>}
          />
          <p className="text-xs text-ink/70">
            Drag sliders to dynamically adjust Spend, Save, and Transport balances. On a PKR 12,400 payout, 50/30/20 allocates PKR 6,200 / 3,720 / 2,480.
          </p>

          <div className="space-y-3 pt-1 text-xs">
            <label className="block">
              <div className="flex justify-between font-bold text-ink">
                <span>Spend Allocation</span>
                <span className="text-primary">{spendPct}%</span>
              </div>
              <RangeInput
                min={10}
                max={80}
                value={spendPct}
                onChange={(e) => handleSpendChange(Number(e.target.value))}
                className="mt-1.5"
              />
            </label>

            <label className="block">
              <div className="flex justify-between font-bold text-ink">
                <span>Save Allocation</span>
                <span className="text-primary">{savePct}%</span>
              </div>
              <RangeInput
                min={5}
                max={Math.max(5, 100 - spendPct)}
                value={savePct}
                onChange={(e) => handleSaveChange(Number(e.target.value))}
                className="mt-1.5"
              />
            </label>

            <div className="flex justify-between rounded-xl bg-canvas px-3 py-2 font-bold text-ink">
              <span>Transport Allocation (Auto-remainder)</span>
              <span className="text-primary">{transportPct}%</span>
            </div>
          </div>

          {/* Demo Simulator Buttons */}
          <div className="border-t border-primary-soft/30 pt-4">
            <div className="mb-2 text-xs font-bold text-ink">Demo Payout Simulator</div>
            <div className="flex flex-wrap gap-2">
              <Button
                icon={<PlusCircle className="h-3.5 w-3.5" />}
                onClick={() =>
                  simulateWalletPayout('Simulated Project Payout (4 Weeks)', 12400, 'Project Payment')
                }
              >
                Simulate +PKR 12,400 Project Pay
              </Button>
              <Button
                variant="accent"
                icon={<Bus className="h-3.5 w-3.5" />}
                onClick={() =>
                  simulateWalletPayout('Simulated Safar Office-Day Allowance', 400, 'Transport Allowance')
                }
              >
                +PKR 400 Safar
              </Button>
            </div>
          </div>
        </Card>

        {/* Transaction History */}
        <Card className="lg:col-span-7">
          <CardHeader
            title="Transaction History"
            action={
              <Badge tone="brand" icon={<Wallet className="h-3 w-3" />}>
                {wallet.transactions.length} Records
              </Badge>
            }
          />

          <div className="mt-3 max-h-[340px] space-y-2.5 overflow-y-auto pr-1">
            {wallet.transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary-soft/30 bg-canvas px-4 py-3 text-xs"
              >
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-primary">
                    <ArrowDownLeft className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-bold text-ink">{tx.title}</div>
                    <div className="text-ink/70">
                      {tx.date} · {tx.type} · {tx.note}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-display text-sm font-extrabold text-primary">
                    +PKR {tx.amountPkr.toLocaleString()}
                  </div>
                  <Badge size="xs" tone={tx.status === 'Completed' ? 'ink' : 'accent'}>
                    {tx.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>

          <Notice className="mt-4">
            <strong>MVP Simulation Notice:</strong> Hisaab is a simulated wallet for demonstration purposes. No real bank or payment gateway is connected; <strong>JazzCash</strong> wallet disbursement is proposed as a potential future integration in the full product roadmap.
          </Notice>
        </Card>
      </div>
    </div>
  );
}
