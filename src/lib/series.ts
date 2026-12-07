import type { WalletState } from '../types/genzip';

/**
 * Wallet balance after each completed transaction, oldest first, ending at the
 * current balance. Transactions are stored newest first.
 */
export function balanceSeries(wallet: WalletState): number[] {
  const balance = wallet.totalEarningsPkr + wallet.transportAllowanceReceivedPkr;
  const done = wallet.transactions.filter((t) => t.status === 'Completed').reverse();
  let running = Math.max(0, balance - done.reduce((sum, t) => sum + t.amountPkr, 0));
  const series = [running];
  for (const t of done) {
    running += t.amountPkr;
    series.push(running);
  }
  return series;
}
