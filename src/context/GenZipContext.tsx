import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_APPLICATIONS,
  INITIAL_HUNAR_EXCHANGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORGANISATIONS,
  INITIAL_PROJECTS,
  INITIAL_SAFAR_JOURNEYS,
  INITIAL_WALLET_STATE,
  INITIAL_YOUTH_PROFILE,
} from '../data/mockData';
import {
  AdminTab,
  AppNotification,
  ApplicationStatus,
  ExperienceMode,
  HunarExchangeItem,
  Organisation,
  ProjectApplication,
  ProjectListing,
  SafarJourneyLog,
  WalletState,
  YouthProfile,
  YouthTab,
} from '../types/genzip';

const STORAGE_KEY = 'genzip_mvp_state_v1';

interface PersistedState {
  youth: YouthProfile;
  organisations: Organisation[];
  exchanges: HunarExchangeItem[];
  projects: ProjectListing[];
  applications: ProjectApplication[];
  safarJourneys: SafarJourneyLog[];
  wallet: WalletState;
  notifications: AppNotification[];
}

function getDefaultPersistedState(): PersistedState {
  return {
    youth: INITIAL_YOUTH_PROFILE,
    organisations: INITIAL_ORGANISATIONS,
    exchanges: INITIAL_HUNAR_EXCHANGES,
    projects: INITIAL_PROJECTS,
    applications: INITIAL_APPLICATIONS,
    safarJourneys: INITIAL_SAFAR_JOURNEYS,
    wallet: INITIAL_WALLET_STATE,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultPersistedState();
    const parsed = JSON.parse(raw) as PersistedState;
    if (!parsed.youth || !parsed.projects || !parsed.wallet) {
      return getDefaultPersistedState();
    }
    return parsed;
  } catch {
    return getDefaultPersistedState();
  }
}

interface GenZipContextValue extends PersistedState {
  mode: ExperienceMode;
  setMode: (mode: ExperienceMode) => void;
  youthTab: YouthTab;
  setYouthTab: (tab: YouthTab) => void;
  /** Project whose detail sheet is open in Explore, if any. */
  openProjectId: string | null;
  /** Go to Explore and open a project's details. Pass null to close them. */
  openProject: (projectId: string | null) => void;
  adminTab: AdminTab;
  setAdminTab: (tab: AdminTab) => void;
  toastMessage: string;
  showToast: (msg: string) => void;
  // Hunar Exchange
  requestExchange: (exchangeId: string) => void;
  acceptIncomingExchange: (exchangeId: string) => void;
  declineIncomingExchange: (exchangeId: string) => void;
  completeExchange: (exchangeId: string) => void;
  createExchangeListing: (payload: {
    teaches: string;
    wants: string;
    duration: string;
    portfolioOutput: string;
  }) => void;
  // Pehla Qadam
  applyToProject: (projectId: string) => void;
  withdrawApplication: (applicationId: string) => void;
  updateApplicationStatus: (
    applicationId: string,
    status: ApplicationStatus,
    rating?: number,
    feedback?: string
  ) => void;
  createProject: (project: Omit<ProjectListing, 'id'>) => void;
  // Organisations
  addOrganisation: (org: Omit<Organisation, 'id' | 'activeProjectsCount' | 'rating'>) => void;
  toggleVerifyOrganisation: (orgId: string) => void;
  // Safar
  markSafarJourneyCompleted: (journeyId: string) => void;
  // Hisaab
  updateWalletAllocation: (spend: number, save: number, transport: number) => void;
  simulateWalletPayout: (
    title: string,
    amountPkr: number,
    type: 'Project Payment' | 'Transport Allowance'
  ) => void;
  // Profile & Notifications
  updateYouthProfile: (updates: Partial<YouthProfile>) => void;
  markAllNotificationsRead: () => void;
  resetDemoData: () => void;
}

const GenZipContext = createContext<GenZipContextValue | null>(null);

export function GenZipProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [mode, setMode] = useState<ExperienceMode>('welcome');
  const [youthTab, setYouthTabState] = useState<YouthTab>('home');
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);
  const [adminTab, setAdminTab] = useState<AdminTab>('overview');
  const [toastMessage, setToastMessage] = useState('');

  // Changing tab closes any open project sheet.
  const setYouthTab = (tab: YouthTab) => {
    setOpenProjectId(null);
    setYouthTabState(tab);
  };

  const openProject = (projectId: string | null) => {
    if (projectId) setYouthTabState('explore');
    setOpenProjectId(projectId);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [state]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? '' : curr));
    }, 4000);
  };

  const pushNotification = (
    notifications: AppNotification[],
    notif: Omit<AppNotification, 'id' | 'time' | 'read'>
  ): AppNotification[] => [
    {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      time: 'Just now',
      read: false,
      ...notif,
    },
    ...notifications,
  ];

  // Hunar Exchange Actions
  const requestExchange = (exchangeId: string) => {
    setState((prev) => {
      const target = prev.exchanges.find((e) => e.id === exchangeId);
      if (!target) return prev;
      return {
        ...prev,
        exchanges: prev.exchanges.map((e) =>
          e.id === exchangeId ? { ...e, status: 'Requested', direction: 'outgoing' } : e
        ),
        notifications: pushNotification(prev.notifications, {
          title: 'Skill Exchange Requested',
          message: `Request sent to ${target.peerName} (${target.teaches} ↔ ${target.wants}).`,
          category: 'hunar',
        }),
      };
    });
    showToast('Skill exchange request sent!');
  };

  const acceptIncomingExchange = (exchangeId: string) => {
    setState((prev) => {
      const target = prev.exchanges.find((e) => e.id === exchangeId);
      if (!target) return prev;
      return {
        ...prev,
        exchanges: prev.exchanges.map((e) =>
          e.id === exchangeId ? { ...e, status: 'Ongoing' } : e
        ),
        notifications: pushNotification(prev.notifications, {
          title: 'Skill Exchange Accepted',
          message: `Ongoing exchange started with ${target.peerName}. Mark completed after your session.`,
          category: 'hunar',
        }),
      };
    });
    showToast('Exchange accepted! Track it under Ongoing Exchanges.');
  };

  const declineIncomingExchange = (exchangeId: string) => {
    setState((prev) => ({
      ...prev,
      exchanges: prev.exchanges.map((e) =>
        e.id === exchangeId ? { ...e, status: 'Available', direction: 'open' } : e
      ),
    }));
    showToast('Incoming exchange request declined.');
  };

  const completeExchange = (exchangeId: string) => {
    let reward = 2;
    setState((prev) => {
      const target = prev.exchanges.find((e) => e.id === exchangeId);
      if (!target || target.status === 'Completed') return prev;
      reward = target.creditsReward;
      const newSkillsAcquired = prev.youth.skillsAcquired.includes(target.teaches)
        ? prev.youth.skillsAcquired
        : [...prev.youth.skillsAcquired, target.teaches];

      return {
        ...prev,
        exchanges: prev.exchanges.map((e) =>
          e.id === exchangeId ? { ...e, status: 'Completed' } : e
        ),
        youth: {
          ...prev.youth,
          creditsEarnedTotal: prev.youth.creditsEarnedTotal + target.creditsReward,
          creditsAvailable: prev.youth.creditsAvailable + target.creditsReward,
          completedExchangesCount: prev.youth.completedExchangesCount + 1,
          skillsAcquired: newSkillsAcquired,
          portfolio: [
            {
              id: `pf-${Date.now()}`,
              title: target.portfolioOutput,
              skill: target.teaches,
              verifiedBy: `Hunar Peer Exchange (${target.peerName})`,
              date: 'Dec 2026',
              summary: `Completed ${target.duration} peer skill swap (${target.wants} ↔ ${target.teaches}).`,
            },
            ...prev.youth.portfolio,
          ],
        },
        notifications: pushNotification(prev.notifications, {
          title: `+${target.creditsReward} Skill Credits Earned`,
          message: `Completed exchange with ${target.peerName} and added "${target.portfolioOutput}" to your verified portfolio.`,
          category: 'hunar',
        }),
      };
    });
    showToast(`Exchange completed! +${reward} Skill Credits & portfolio updated.`);
  };

  const createExchangeListing = (payload: {
    teaches: string;
    wants: string;
    duration: string;
    portfolioOutput: string;
  }) => {
    setState((prev) => ({
      ...prev,
      youth: {
        ...prev.youth,
        skillsToTeach: prev.youth.skillsToTeach.includes(payload.teaches)
          ? prev.youth.skillsToTeach
          : [...prev.youth.skillsToTeach, payload.teaches],
        skillsToLearn: prev.youth.skillsToLearn.includes(payload.wants)
          ? prev.youth.skillsToLearn
          : [...prev.youth.skillsToLearn, payload.wants],
      },
      exchanges: [
        {
          id: `hx-${Date.now()}`,
          peerName: `${prev.youth.fullName} (Your Listing)`,
          peerAge: prev.youth.age,
          peerCity: `${prev.youth.city} (${prev.youth.area})`,
          category: payload.teaches,
          teaches: payload.teaches,
          wants: payload.wants,
          duration: payload.duration,
          creditsReward: 2,
          portfolioOutput: payload.portfolioOutput,
          status: 'Requested',
          direction: 'outgoing',
        },
        ...prev.exchanges,
      ],
    }));
    showToast('Your skill exchange offer is now listed!');
  };

  // Pehla Qadam Actions
  const applyToProject = (projectId: string) => {
    setState((prev) => {
      const proj = prev.projects.find((p) => p.id === projectId);
      if (!proj) return prev;
      const alreadyApplied = prev.applications.some(
        (a) =>
          a.projectId === projectId &&
          a.applicantId === prev.youth.id &&
          a.status !== 'Rejected'
      );
      if (alreadyApplied) return prev;

      const newApp: ProjectApplication = {
        id: `app-${Date.now()}`,
        projectId,
        applicantId: prev.youth.id,
        applicantName: prev.youth.fullName,
        applicantAge: prev.youth.age,
        applicantCity: prev.youth.city,
        applicantEducation: prev.youth.education,
        applicantSkills: prev.youth.skillsAcquired,
        applicantCredits: prev.youth.creditsAvailable,
        appliedDate: '06 Dec 2026',
        status: 'Applied',
      };

      return {
        ...prev,
        applications: [newApp, ...prev.applications],
        notifications: pushNotification(prev.notifications, {
          title: 'Application Submitted',
          message: `Applied to ${proj.title} at ${proj.organisationName}.`,
          category: 'application',
        }),
      };
    });
    showToast('Application submitted to Pehla Qadam!');
  };

  const withdrawApplication = (applicationId: string) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.filter((a) => a.id !== applicationId),
    }));
    showToast('Application withdrawn.');
  };

  const updateApplicationStatus = (
    applicationId: string,
    status: ApplicationStatus,
    rating = 4.9,
    feedback = 'Strong communication, punctual daytime attendance, and clean deliverables.'
  ) => {
    setState((prev) => {
      const app = prev.applications.find((a) => a.id === applicationId);
      if (!app) return prev;
      const proj = prev.projects.find((p) => p.id === app.projectId);
      const isYouthApplicant = app.applicantId === prev.youth.id;
      const wasAlreadyCompleted = app.status === 'Completed';

      const updatedApps = prev.applications.map((a) =>
        a.id === applicationId
          ? {
              ...a,
              status,
              employerRating: status === 'Completed' ? rating : a.employerRating,
              employerFeedback: status === 'Completed' ? feedback : a.employerFeedback,
            }
          : a
      );

      let nextWallet = prev.wallet;
      let nextNotifications = prev.notifications;
      let nextYouth = prev.youth;

      if (isYouthApplicant && proj) {
        nextNotifications = pushNotification(nextNotifications, {
          title: `Application ${status}`,
          message: `${proj.organisationName} updated "${proj.title}" to ${status}.`,
          category: 'application',
        });

        if (status === 'Completed' && !wasAlreadyCompleted) {
          nextWallet = {
            ...prev.wallet,
            totalEarningsPkr: prev.wallet.totalEarningsPkr + proj.paymentPkr,
            transactions: [
              {
                id: `tx-${Date.now()}`,
                title: `Project Payout: ${proj.title}`,
                type: 'Project Payment',
                date: '06 Dec 2026',
                amountPkr: proj.paymentPkr,
                status: 'Completed',
                note: `${proj.organisationName} · Auto-split (${prev.wallet.allocationPct.spend}/${prev.wallet.allocationPct.save}/${prev.wallet.allocationPct.transport})`,
              },
              ...prev.wallet.transactions,
            ],
          };

          nextYouth = {
            ...prev.youth,
            skillsAcquired: Array.from(
              new Set([...prev.youth.skillsAcquired, ...proj.requiredSkills])
            ),
          };

          nextNotifications = pushNotification(nextNotifications, {
            title: 'Payment Received in Hisaab',
            message: `PKR ${proj.paymentPkr.toLocaleString()} credited for "${proj.title}".`,
            category: 'wallet',
          });
        }
      }

      return {
        ...prev,
        applications: updatedApps,
        wallet: nextWallet,
        youth: nextYouth,
        notifications: nextNotifications,
      };
    });
    showToast(`Application updated to "${status}".`);
  };

  const createProject = (project: Omit<ProjectListing, 'id'>) => {
    setState((prev) => ({
      ...prev,
      projects: [
        {
          id: `proj-${Date.now()}`,
          ...project,
        },
        ...prev.projects,
      ],
      organisations: prev.organisations.map((o) =>
        o.id === project.organisationId
          ? { ...o, activeProjectsCount: o.activeProjectsCount + 1 }
          : o
      ),
      notifications: pushNotification(prev.notifications, {
        title: 'New Verified Opportunity',
        message: `${project.organisationName} posted "${project.title}" (PKR ${project.paymentPkr.toLocaleString()}).`,
        category: 'opportunity',
      }),
    }));
    showToast(`Published "${project.title}" to Pehla Qadam!`);
  };

  // Organisation Management
  const addOrganisation = (
    org: Omit<Organisation, 'id' | 'activeProjectsCount' | 'rating'>
  ) => {
    setState((prev) => ({
      ...prev,
      organisations: [
        {
          id: `org-${Date.now()}`,
          activeProjectsCount: 0,
          rating: 4.8,
          ...org,
        },
        ...prev.organisations,
      ],
    }));
    showToast(`Added partner organisation "${org.name}".`);
  };

  const toggleVerifyOrganisation = (orgId: string) => {
    setState((prev) => ({
      ...prev,
      organisations: prev.organisations.map((o) =>
        o.id === orgId ? { ...o, verified: !o.verified } : o
      ),
    }));
    showToast('Organisation verification status updated.');
  };

  // Safar
  const markSafarJourneyCompleted = (journeyId: string) => {
    setState((prev) => {
      const target = prev.safarJourneys.find((j) => j.id === journeyId);
      if (!target || target.status === 'Completed') return prev;

      return {
        ...prev,
        safarJourneys: prev.safarJourneys.map((j) =>
          j.id === journeyId ? { ...j, status: 'Completed' } : j
        ),
        wallet: {
          ...prev.wallet,
          transportAllowanceReceivedPkr:
            prev.wallet.transportAllowanceReceivedPkr + target.amountPkr,
          pendingPaymentsPkr: Math.max(0, prev.wallet.pendingPaymentsPkr - target.amountPkr),
          transactions: [
            {
              id: `tx-safar-${Date.now()}`,
              title: `Safar Allowance: ${target.dayLabel}`,
              type: 'Transport Allowance',
              date: '06 Dec 2026',
              amountPkr: target.amountPkr,
              status: 'Completed',
              note: `${target.location} · Eligible office-day journey completed`,
            },
            ...prev.wallet.transactions,
          ],
        },
        notifications: pushNotification(prev.notifications, {
          title: 'Safar Allowance Credited',
          message: `PKR ${target.amountPkr} credited to Hisaab for ${target.dayLabel}.`,
          category: 'wallet',
        }),
      };
    });
    showToast('Office-day journey marked completed! PKR 400 added to Hisaab.');
  };

  // Hisaab
  const updateWalletAllocation = (spend: number, save: number, transport: number) => {
    if (spend + save + transport !== 100) return;
    setState((prev) => ({
      ...prev,
      wallet: {
        ...prev.wallet,
        allocationPct: { spend, save, transport },
      },
    }));
    showToast(`Hisaab allocation updated: ${spend}% Spend / ${save}% Save / ${transport}% Transport`);
  };

  const simulateWalletPayout = (
    title: string,
    amountPkr: number,
    type: 'Project Payment' | 'Transport Allowance'
  ) => {
    setState((prev) => ({
      ...prev,
      wallet: {
        ...prev.wallet,
        totalEarningsPkr:
          type === 'Project Payment'
            ? prev.wallet.totalEarningsPkr + amountPkr
            : prev.wallet.totalEarningsPkr,
        transportAllowanceReceivedPkr:
          type === 'Transport Allowance'
            ? prev.wallet.transportAllowanceReceivedPkr + amountPkr
            : prev.wallet.transportAllowanceReceivedPkr,
        transactions: [
          {
            id: `tx-sim-${Date.now()}`,
            title,
            type,
            date: '06 Dec 2026',
            amountPkr,
            status: 'Completed',
            note:
              type === 'Project Payment'
                ? `Simulated payout · Split ${prev.wallet.allocationPct.spend}/${prev.wallet.allocationPct.save}/${prev.wallet.allocationPct.transport}`
                : 'Simulated Safar commute support payout',
          },
          ...prev.wallet.transactions,
        ],
      },
      notifications: pushNotification(prev.notifications, {
        title: 'Simulated Payout Credited',
        message: `PKR ${amountPkr.toLocaleString()} (${title}) added to Hisaab.`,
        category: 'wallet',
      }),
    }));
    showToast(`Simulated PKR ${amountPkr.toLocaleString()} added to Hisaab!`);
  };

  // Profile & Notifications
  const updateYouthProfile = (updates: Partial<YouthProfile>) => {
    setState((prev) => {
      const nextName = updates.fullName ?? prev.youth.fullName;
      const initials = nextName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0].toUpperCase())
        .join('');
      return {
        ...prev,
        youth: {
          ...prev.youth,
          ...updates,
          avatarInitials: initials || prev.youth.avatarInitials,
        },
      };
    });
    showToast('Profile settings saved.');
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const resetDemoData = () => {
    const fresh = getDefaultPersistedState();
    setState(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    setYouthTab('home');
    setAdminTab('overview');
    showToast('Demo data restored to initial state.');
  };

  return (
    <GenZipContext.Provider
      value={{
        ...state,
        mode,
        setMode,
        youthTab,
        setYouthTab,
        openProjectId,
        openProject,
        adminTab,
        setAdminTab,
        toastMessage,
        showToast,
        requestExchange,
        acceptIncomingExchange,
        declineIncomingExchange,
        completeExchange,
        createExchangeListing,
        applyToProject,
        withdrawApplication,
        updateApplicationStatus,
        createProject,
        addOrganisation,
        toggleVerifyOrganisation,
        markSafarJourneyCompleted,
        updateWalletAllocation,
        simulateWalletPayout,
        updateYouthProfile,
        markAllNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </GenZipContext.Provider>
  );
}

export function useGenZip() {
  const ctx = useContext(GenZipContext);
  if (!ctx) throw new Error('useGenZip must be used inside GenZipProvider');
  return ctx;
}
