import { Briefcase, Bus, Home, RefreshCw, TrendingUp, Wallet } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { YouthTab } from '../types/genzip';

export interface ModuleInfo {
  tab: YouthTab;
  /** Short label for navigation. */
  label: string;
  /** Programme name, as used in the brief. */
  name: string;
  /** Module name in Urdu script. */
  urdu?: string;
  description: string;
  icon: LucideIcon;
}

export const HOME: ModuleInfo = {
  tab: 'home',
  label: 'Home',
  name: 'Home',
  description: 'Your balance, progress and what to do next.',
  icon: Home,
};

/** The five GenZip modules, in programme order. */
export const MODULES: ModuleInfo[] = [
  {
    tab: 'hunar',
    label: 'Hunar',
    name: 'Hunar Exchange',
    urdu: 'ہنر',
    description: 'Swap skills with peers, earn credits and build a verified portfolio.',
    icon: RefreshCw,
  },
  {
    tab: 'explore',
    label: 'Explore',
    name: 'Pehla Qadam',
    urdu: 'پہلا قدم',
    description: 'Vetted 2–6 week paid projects, with transparent eligibility rules.',
    icon: Briefcase,
  },
  {
    tab: 'journey',
    label: 'Journey',
    name: 'Agla Qadam',
    urdu: 'اگلا قدم',
    description: 'Turn good work into repeat projects and part-time roles.',
    icon: TrendingUp,
  },
  {
    tab: 'safar',
    label: 'Safar',
    name: 'Safar',
    urdu: 'سفر',
    description: 'Transport allowance for office days and safer commute filters.',
    icon: Bus,
  },
  {
    tab: 'hisaab',
    label: 'Hisaab',
    name: 'Hisaab',
    urdu: 'حساب',
    description: 'Your own-name wallet, split into Spend, Save and Transport.',
    icon: Wallet,
  },
];

export function moduleFor(tab: YouthTab): ModuleInfo | undefined {
  return tab === 'home' ? HOME : MODULES.find((m) => m.tab === tab);
}
