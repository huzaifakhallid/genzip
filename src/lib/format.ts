/** "PKR 14,800" */
export function pkr(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString('en-US')}`;
}

/** "14,800" */
export function num(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}

/** Greeting for the current local time. */
export function greeting(date = new Date()): string {
  const h = date.getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}
