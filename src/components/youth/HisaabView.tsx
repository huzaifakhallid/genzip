import React, { useState } from 'react';
import {
  ArrowDownLeft,
  Bus,
  Info,
  PiggyBank,
  PlusCircle,
  ShieldCheck,
  ShoppingBag,
  Wallet,
} from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';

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
      {/* Fintech Wallet Hero */}
      <div className="rounded-3xl bg-gradient-to-br from-[#211936] via-[#34216B] to-[#5932D5] p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9D84F] px-3 py-1 text-xs font-bold text-[#211936]">
              Module 5 · Hisaab · Simulated Youth Wallet
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold">
              Your money. Your control.
            </h2>
            <p className="mt-1 text-sm text-[#B9A2F4]">
              Own-name wallet for <strong>{youth.fullName}</strong> · Independent personal earnings management.
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 px-5 py-3 text-right ring-1 ring-[#B9A2F4]/30">
            <div className="text-[11px] uppercase tracking-wider text-[#B9A2F4]">
              Total Wallet Balance
            </div>
            <div className="font-display text-3xl font-extrabold text-[#F9D84F]">
              PKR {totalWalletBalance.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
            <div className="text-[11px] text-[#B9A2F4]">Total Project Earnings</div>
            <div className="mt-0.5 font-display text-lg font-extrabold text-white">
              PKR {wallet.totalEarningsPkr.toLocaleString()}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
            <div className="text-[11px] text-[#B9A2F4]">Monthly Income (Dec)</div>
            <div className="mt-0.5 font-display text-lg font-extrabold text-white">
              PKR {totalWalletBalance.toLocaleString()}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
            <div className="text-[11px] text-[#B9A2F4]">Transport Allowance</div>
            <div className="mt-0.5 font-display text-lg font-extrabold text-[#F9D84F]">
              PKR {wallet.transportAllowanceReceivedPkr.toLocaleString()}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
            <div className="text-[11px] text-[#B9A2F4]">Pending Payments</div>
            <div className="mt-0.5 font-display text-lg font-extrabold text-white">
              PKR {wallet.pendingPaymentsPkr.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Three Wallet Categories: SPEND / SAVE / TRANSPORT */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5932D5]">
              <ShoppingBag className="h-4 w-4" /> 1. SPEND
            </span>
            <span className="rounded-full bg-[#F5F2FC] px-2.5 py-0.5 text-xs font-bold text-[#211936]">
              {spendPct}%
            </span>
          </div>
          <div className="mt-3 font-display text-2xl font-extrabold text-[#211936]">
            PKR {spendBalance.toLocaleString()}
          </div>
          <p className="mt-1 text-xs text-[#211936]/70">
            Available for everyday personal and household expenses.
          </p>
        </div>

        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5932D5]">
              <PiggyBank className="h-4 w-4" /> 2. SAVE
            </span>
            <span className="rounded-full bg-[#F9D84F] px-2.5 py-0.5 text-xs font-bold text-[#211936]">
              {savePct}%
            </span>
          </div>
          <div className="mt-3 font-display text-2xl font-extrabold text-[#211936]">
            PKR {saveBalance.toLocaleString()}
          </div>
          <p className="mt-1 text-xs text-[#211936]/70">
            Reserved for personal savings goals and future courses.
          </p>
        </div>

        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#5932D5]">
              <Bus className="h-4 w-4" /> 3. TRANSPORT
            </span>
            <span className="rounded-full bg-[#B9A2F4]/40 px-2.5 py-0.5 text-xs font-bold text-[#211936]">
              {transportPct}% + Safar
            </span>
          </div>
          <div className="mt-3 font-display text-2xl font-extrabold text-[#5932D5]">
            PKR {transportBalance.toLocaleString()}
          </div>
          <p className="mt-1 text-xs text-[#211936]/70">
            Dedicated commuting reserve (includes PKR {wallet.transportAllowanceReceivedPkr.toLocaleString()} Safar support).
          </p>
        </div>
      </div>

      {/* Dynamic Allocation Adjuster + Simulated Payout Demo Controls */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm lg:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Adjust Allocation Splits
            </h3>
            <button
              onClick={resetExampleSplit}
              className="text-xs font-bold text-[#5932D5] hover:underline"
            >
              Reset 50 / 30 / 20
            </button>
          </div>
          <p className="text-xs text-[#211936]/70">
            Drag sliders to dynamically adjust Spend, Save, and Transport balances. On a PKR 12,400 payout, 50/30/20 allocates PKR 6,200 / 3,720 / 2,480.
          </p>

          <div className="space-y-3 pt-1 text-xs">
            <label className="block">
              <div className="flex justify-between font-bold text-[#211936]">
                <span>Spend Allocation</span>
                <span className="text-[#5932D5]">{spendPct}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={80}
                value={spendPct}
                onChange={(e) => handleSpendChange(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#5932D5]"
              />
            </label>

            <label className="block">
              <div className="flex justify-between font-bold text-[#211936]">
                <span>Save Allocation</span>
                <span className="text-[#5932D5]">{savePct}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={Math.max(5, 100 - spendPct)}
                value={savePct}
                onChange={(e) => handleSaveChange(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#5932D5]"
              />
            </label>

            <div className="flex justify-between rounded-xl bg-[#F5F2FC] px-3 py-2 font-bold text-[#211936]">
              <span>Transport Allocation (Auto-remainder)</span>
              <span className="text-[#5932D5]">{transportPct}%</span>
            </div>
          </div>

          {/* Demo Simulator Buttons */}
          <div className="border-t border-[#B9A2F4]/30 pt-4">
            <div className="mb-2 text-xs font-bold text-[#211936]">
              Demo Payout Simulator
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() =>
                  simulateWalletPayout(
                    'Simulated Project Payout (4 Weeks)',
                    12400,
                    'Project Payment'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5932D5] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#211936]"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                Simulate +PKR 12,400 Project Pay
              </button>
              <button
                onClick={() =>
                  simulateWalletPayout(
                    'Simulated Safar Office-Day Allowance',
                    400,
                    'Transport Allowance'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F9D84F] px-3.5 py-2 text-xs font-bold text-[#211936] hover:bg-[#B9A2F4]"
              >
                <Bus className="h-3.5 w-3.5" />
                +PKR 400 Safar
              </button>
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Transaction History
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F2FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#5932D5]">
              <Wallet className="h-3 w-3" /> {wallet.transactions.length} Records
            </span>
          </div>

          <div className="mt-3 max-h-[340px] space-y-2.5 overflow-y-auto pr-1">
            {wallet.transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#B9A2F4]/30 bg-[#F5F2FC] px-4 py-3 text-xs"
              >
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-[#5932D5]">
                    <ArrowDownLeft className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-bold text-[#211936]">{tx.title}</div>
                    <div className="text-[#211936]/70">
                      {tx.date} · {tx.type} · {tx.note}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-display text-sm font-extrabold text-[#5932D5]">
                    +PKR {tx.amountPkr.toLocaleString()}
                  </div>
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      tx.status === 'Completed'
                        ? 'bg-[#211936] text-[#F9D84F]'
                        : 'bg-[#F9D84F] text-[#211936]'
                    }`}
                  >
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Explicit MVP Integration Disclaimer */}
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#B9A2F4]/40 bg-[#F5F2FC] p-3 text-xs text-[#211936]/80">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#5932D5]" />
            <span>
              <strong>MVP Simulation Notice:</strong> Hisaab is a simulated wallet for demonstration purposes. No real bank or payment gateway is connected; <strong>JazzCash</strong> wallet disbursement is proposed as a potential future integration in the full product roadmap.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
