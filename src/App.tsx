import React, { useEffect, useRef, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  Inbox,
  LayoutGrid,
  RotateCcw,
  UserRound,
} from 'lucide-react';
import { GenZipProvider, useGenZip } from './context/GenZipContext';
import { AppShell, NavItem } from './components/AppShell';
import { WelcomeDemoScreen } from './components/WelcomeDemoScreen';
import { YouthHomeView } from './components/youth/YouthHomeView';
import { HunarExchangeView } from './components/youth/HunarExchangeView';
import { PehlaQadamView } from './components/youth/PehlaQadamView';
import { AglaQadamView } from './components/youth/AglaQadamView';
import { SafarView } from './components/youth/SafarView';
import { HisaabView } from './components/youth/HisaabView';
import { ProfileSettingsView } from './components/youth/ProfileSettingsView';
import { AdminDashboardView } from './components/admin/AdminDashboardView';
import { HOME, MODULES } from './lib/modules';
import { duration, ease } from './lib/motion';
import type { AdminTab, AppNotification, YouthTab } from './types/genzip';
import {
  Avatar,
  Button,
  IconButton,
  Popover,
  SegmentedControl,
  Sheet,
  Toast,
  cx,
  useMediaQuery,
} from './components/ui';

const YOUTH_NAV: NavItem<YouthTab>[] = [
  { id: HOME.tab, label: HOME.label, icon: HOME.icon },
  ...MODULES.map((m) => ({
    id: m.tab,
    label: m.label,
    urdu: m.urdu,
    icon: m.icon,
    // Five tabs fit a phone; Safar is reached from Home there.
    desktopOnly: m.tab === 'safar',
  })),
];

const ADMIN_NAV: NavItem<AdminTab>[] = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'organisations', label: 'Organisations', shortLabel: 'Orgs', icon: Building2 },
  { id: 'projects', label: 'Projects', icon: Briefcase },
  { id: 'applications', label: 'Applications', shortLabel: 'Applicants', icon: Inbox },
  { id: 'analytics', label: 'Impact & KPIs', shortLabel: 'KPIs', icon: BarChart3 },
];

function YouthPage({ tab }: { tab: YouthTab }) {
  switch (tab) {
    case 'explore':
      return <PehlaQadamView />;
    case 'hunar':
      return <HunarExchangeView />;
    case 'journey':
      return <AglaQadamView />;
    case 'safar':
      return <SafarView />;
    case 'hisaab':
      return <HisaabView />;
    case 'profile':
      return <ProfileSettingsView />;
    default:
      return <YouthHomeView />;
  }
}

/* ------------------------------- Notifications ------------------------------ */

function NotificationList({ items, unread }: { items: AppNotification[]; unread: Set<string> }) {
  if (items.length === 0) {
    return <p className="px-5 py-8 text-center text-sm text-muted">Nothing new.</p>;
  }
  return (
    <ul className="divide-y divide-line">
      {items.map((n) => (
        <li key={n.id} className="flex gap-3 px-5 py-3.5">
          <span
            aria-hidden
            className={cx('mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full', unread.has(n.id) ? 'bg-accent' : 'bg-transparent')}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-medium">{n.title}</span>
              <span className="shrink-0 text-xs text-faint">{n.time}</span>
            </div>
            <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{n.message}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Notifications({ isDesktop }: { isDesktop: boolean }) {
  const { notifications, markAllNotificationsRead } = useGenZip();
  const [open, setOpen] = useState(false);
  // Remember which were unread when the panel opened, so their dots stay
  // visible while it is open even though they are now marked read.
  const [unreadAtOpen, setUnreadAtOpen] = useState<Set<string>>(new Set());
  const unreadCount = notifications.filter((n) => !n.read).length;

  const toggle = () => {
    if (!open) {
      setUnreadAtOpen(new Set(notifications.filter((n) => !n.read).map((n) => n.id)));
      markAllNotificationsRead();
    }
    setOpen((o) => !o);
  };

  const button = (
    <IconButton label="Notifications" badge={unreadCount} onClick={toggle} aria-expanded={open}>
      <Bell className="h-[18px] w-[18px]" strokeWidth={1.75} />
    </IconButton>
  );

  if (isDesktop) {
    return (
      <div className="relative">
        {button}
        <Popover open={open} onClose={() => setOpen(false)} className="w-[380px] overflow-hidden">
          <div className="border-b border-line px-5 py-3.5 text-sm font-semibold">Notifications</div>
          <div className="max-h-[420px] overflow-y-auto">
            <NotificationList items={notifications} unread={unreadAtOpen} />
          </div>
        </Popover>
      </div>
    );
  }

  return (
    <>
      {button}
      <Sheet open={open} onClose={() => setOpen(false)} title="Notifications">
        <div className="-mx-5">
          <NotificationList items={notifications} unread={unreadAtOpen} />
        </div>
      </Sheet>
    </>
  );
}

/* ----------------------------------- Shell ---------------------------------- */

function ModeSwitch() {
  const { mode, setMode } = useGenZip();
  return (
    <SegmentedControl
      label="Demo view"
      block
      tone="dark"
      value={mode === 'admin' ? 'admin' : 'youth'}
      onChange={(v) => setMode(v)}
      options={[
        { value: 'youth', label: 'Youth' },
        { value: 'admin', label: 'Organisation' },
      ]}
    />
  );
}

function GenZipShell() {
  const { mode, setMode, youthTab, setYouthTab, adminTab, setAdminTab, youth, resetDemoData, toastMessage } =
    useGenZip();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const pageKey = mode === 'admin' ? `admin-${adminTab}` : `youth-${youthTab}`;
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
  }, [pageKey]);

  if (mode === 'welcome') {
    return (
      <>
        <WelcomeDemoScreen />
        <Toast message={toastMessage} />
      </>
    );
  }

  const resetButton = (
    <IconButton label="Reset demo data" onClick={resetDemoData}>
      <RotateCcw className="h-4 w-4" strokeWidth={1.75} />
    </IconButton>
  );

  const page = (
    <motion.div
      key={pageKey}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: duration.base, ease: ease.out }}
    >
      {mode === 'admin' ? <AdminDashboardView /> : <YouthPage tab={youthTab} />}
    </motion.div>
  );

  if (mode === 'admin') {
    return (
      <>
        <AppShell
          area="Organisation"
          nav={ADMIN_NAV}
          active={adminTab}
          onNavigate={setAdminTab}
          onHome={() => setMode('welcome')}
          toolbar={resetButton}
          mobileToolbar={
            <Button variant="secondary" size="sm" onClick={() => setMode('youth')}>
              Youth app
            </Button>
          }
          sidebarFooter={<ModeSwitch />}
        >
          {page}
        </AppShell>
        <Toast message={toastMessage} />
      </>
    );
  }

  return (
    <>
      <AppShell
        area="Youth app"
        nav={YOUTH_NAV}
        active={youthTab}
        pageLabel={youthTab === 'profile' ? 'Profile' : undefined}
        onNavigate={setYouthTab}
        onHome={() => setMode('welcome')}
        toolbar={
          <>
            {isDesktop && <Notifications isDesktop />}
            {resetButton}
          </>
        }
        mobileToolbar={
          <>
            {!isDesktop && <Notifications isDesktop={false} />}
            <button
              type="button"
              onClick={() => setYouthTab('profile')}
              aria-label="Profile"
              className="ml-1 rounded-full"
            >
              <Avatar initials={youth.avatarInitials} size="sm" />
            </button>
          </>
        }
        sidebarFooter={
          <div className="space-y-3">
            <ModeSwitch />
            <button
              type="button"
              onClick={() => setYouthTab('profile')}
              aria-current={youthTab === 'profile' ? 'page' : undefined}
              className={cx(
                'flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors duration-150',
                youthTab === 'profile' ? 'bg-navy-raised' : 'hover:bg-white/[0.06]'
              )}
            >
              <Avatar initials={youth.avatarInitials} size="sm" tone="accent" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-white">{youth.fullName}</span>
                <span className="block truncate text-xs text-on-navy">
                  {youth.age} · {youth.city}
                </span>
              </span>
              <UserRound className="h-4 w-4 shrink-0 text-on-navy" strokeWidth={1.75} />
            </button>
          </div>
        }
      >
        {page}
      </AppShell>
      <Toast message={toastMessage} />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <GenZipProvider>
        <GenZipShell />
      </GenZipProvider>
    </MotionConfig>
  );
}
