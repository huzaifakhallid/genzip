import React, { useState } from 'react';
import {
  Bell,
  Briefcase,
  Building2,
  Bus,
  CheckCircle2,
  Compass,
  Home,
  RefreshCw,
  RotateCcw,
  TrendingUp,
  User,
  Wallet,
} from 'lucide-react';
import { GenZipProvider, useGenZip } from './context/GenZipContext';
import { WelcomeDemoScreen } from './components/WelcomeDemoScreen';
import { YouthHomeView } from './components/youth/YouthHomeView';
import { HunarExchangeView } from './components/youth/HunarExchangeView';
import { PehlaQadamView } from './components/youth/PehlaQadamView';
import { AglaQadamView } from './components/youth/AglaQadamView';
import { SafarView } from './components/youth/SafarView';
import { HisaabView } from './components/youth/HisaabView';
import { ProfileSettingsView } from './components/youth/ProfileSettingsView';
import { AdminDashboardView } from './components/admin/AdminDashboardView';
import { YouthTab } from './types/genzip';

function GenZipShell() {
  const {
    mode,
    setMode,
    youthTab,
    setYouthTab,
    youth,
    notifications,
    markAllNotificationsRead,
    resetDemoData,
    toastMessage,
  } = useGenZip();

  const [notifOpen, setNotifOpen] = useState(false);

  if (mode === 'welcome') {
    return <WelcomeDemoScreen />;
  }

  const unreadCount = notifications.filter((n) => !n.read).length;

  const bottomNavItems: { id: YouthTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'hunar', label: 'Hunar', icon: RefreshCw },
    { id: 'journey', label: 'My Journey', icon: TrendingUp },
    { id: 'hisaab', label: 'Hisaab', icon: Wallet },
  ];

  const renderYouthPage = () => {
    switch (youthTab) {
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
  };

  return (
    <div className="min-h-screen bg-[#F5F2FC] pb-24 text-[#211936] md:pb-10">
      {/* Persistent Top Application Bar */}
      <header className="sticky top-0 z-40 border-b border-[#B9A2F4]/40 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          {/* Brand */}
          <button
            onClick={() => setMode('welcome')}
            className="flex items-center gap-3 text-left"
            title="Return to Demo Welcome Screen"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#5932D5] to-[#211936] font-display text-lg font-extrabold text-[#F9D84F] shadow-sm">
              GZ
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-extrabold tracking-tight text-[#211936]">
                  GenZip
                </span>
                <span className="rounded-full bg-[#F9D84F] px-2.5 py-0.5 text-[10px] font-bold text-[#211936]">
                  Level Up at 18
                </span>
              </div>
              <p className="text-[11px] font-medium text-[#211936]/65">
                JazzWorld × FAST-NUCES · Demo Mode
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links for Youth */}
          {mode === 'youth' && (
            <nav className="hidden items-center gap-1 rounded-xl bg-[#F5F2FC] p-1 md:flex">
              {bottomNavItems.map((item) => {
                const Icon = item.icon;
                const active = youthTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setYouthTab(item.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'bg-[#5932D5] text-white shadow-xs'
                        : 'text-[#211936]/75 hover:text-[#211936]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <button
                onClick={() => setYouthTab('safar')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  youthTab === 'safar'
                    ? 'bg-[#5932D5] text-white shadow-xs'
                    : 'text-[#211936]/75 hover:text-[#211936]'
                }`}
              >
                <Bus className="h-3.5 w-3.5" />
                <span>Safar</span>
              </button>
            </nav>
          )}

          {/* Right Controls: Experience Switcher + Notifications + Profile + Reset */}
          <div className="flex items-center gap-2">
            {/* Experience Switcher */}
            <div className="flex items-center rounded-xl bg-[#F5F2FC] p-1 ring-1 ring-[#B9A2F4]/40">
              <button
                onClick={() => setMode('youth')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  mode === 'youth'
                    ? 'bg-[#5932D5] text-white'
                    : 'text-[#211936]/70 hover:text-[#211936]'
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Youth App</span>
              </button>
              <button
                onClick={() => setMode('admin')}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                  mode === 'admin'
                    ? 'bg-[#211936] text-[#F9D84F]'
                    : 'text-[#211936]/70 hover:text-[#211936]'
                }`}
              >
                <Building2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Org / Admin</span>
              </button>
            </div>

            {/* Notification Centre */}
            {mode === 'youth' && (
              <div className="relative">
                <button
                  onClick={() => {
                    setNotifOpen((o) => !o);
                    if (!notifOpen) markAllNotificationsRead();
                  }}
                  aria-label="Notifications"
                  className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#B9A2F4]/50 bg-white text-[#211936] hover:bg-[#F5F2FC]"
                >
                  <Bell className="h-4 w-4 text-[#5932D5]" />
                  {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F9D84F] text-[10px] font-extrabold text-[#211936]">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#B9A2F4]/50 bg-white p-4 shadow-xl">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-[#211936]">
                        Notification Centre
                      </span>
                      <button
                        onClick={() => setNotifOpen(false)}
                        className="text-xs font-semibold text-[#5932D5]"
                      >
                        Close
                      </button>
                    </div>
                    <div className="mt-3 max-h-72 space-y-2 overflow-y-auto">
                      {notifications.map((n) => (
                        <div key={n.id} className="rounded-xl bg-[#F5F2FC] p-2.5 text-xs">
                          <div className="flex justify-between font-bold text-[#211936]">
                            <span>{n.title}</span>
                            <span className="text-[10px] font-normal text-[#211936]/55">
                              {n.time}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[#211936]/75">{n.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Profile Button */}
            {mode === 'youth' && (
              <button
                onClick={() => setYouthTab('profile')}
                title="Profile & Account Settings"
                className={`flex h-9 w-9 items-center justify-center rounded-xl font-display text-xs font-extrabold transition ${
                  youthTab === 'profile'
                    ? 'bg-[#5932D5] text-white ring-2 ring-[#F9D84F]'
                    : 'bg-[#211936] text-[#F9D84F] hover:bg-[#5932D5] hover:text-white'
                }`}
              >
                {youth.avatarInitials}
              </button>
            )}

            {/* Reset Demo Data */}
            <button
              onClick={resetDemoData}
              title="Reset Demo Data"
              className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#B9A2F4]/50 bg-white px-2.5 text-xs font-semibold text-[#211936] hover:bg-[#F5F2FC]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#5932D5]" />
              <span className="hidden lg:inline">Reset</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        {mode === 'youth' ? renderYouthPage() : <AdminDashboardView />}
      </main>

      {/* Persistent Mobile Bottom Navigation Bar (5 Tabs per Spec) */}
      {mode === 'youth' && (
        <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-[#B9A2F4]/50 bg-white/95 px-1 py-1.5 backdrop-blur-md md:hidden">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            const active = youthTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setYouthTab(item.id)}
                className={`flex flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] font-bold transition ${
                  active ? 'text-[#5932D5]' : 'text-[#211936]/60'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 right-4 z-50 flex max-w-sm items-center gap-2 rounded-xl bg-[#211936] px-4 py-3 text-xs font-semibold text-white shadow-2xl ring-1 ring-[#B9A2F4]/40 md:bottom-5">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F9D84F]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <GenZipProvider>
      <GenZipShell />
    </GenZipProvider>
  );
}
