export type ExperienceMode = 'welcome' | 'youth' | 'admin';

export type YouthTab = 'home' | 'explore' | 'hunar' | 'journey' | 'hisaab' | 'safar' | 'profile';

export type AdminTab = 'overview' | 'organisations' | 'projects' | 'applications' | 'analytics';

export type WorkArrangement = 'Remote' | 'Hybrid' | 'On-site';

export type ApplicationStatus =
  | 'Applied'
  | 'Under Review'
  | 'Shortlisted'
  | 'Accepted'
  | 'Rejected'
  | 'Completed';

export type ExchangeStatus = 'Available' | 'Requested' | 'Incoming' | 'Ongoing' | 'Completed';

export interface PortfolioItem {
  id: string;
  title: string;
  skill: string;
  verifiedBy: string;
  date: string;
  summary: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface YouthProfile {
  id: string;
  fullName: string;
  age: number;
  city: string;
  area: string;
  education: string;
  avatarInitials: string;
  skillsToTeach: string[];
  skillsToLearn: string[];
  skillsAcquired: string[];
  availableHoursPerWeek: number;
  preferredArrangement: WorkArrangement | 'Any';
  daytimeOnly: boolean;
  creditsEarnedTotal: number;
  creditsAvailable: number;
  completedExchangesCount: number;
  ownNameWalletVerified: boolean;
  accountNotificationsEnabled: boolean;
  portfolio: PortfolioItem[];
  achievements: AchievementBadge[];
}

export interface HunarExchangeItem {
  id: string;
  peerName: string;
  peerAge: number;
  peerCity: string;
  category: string;
  teaches: string;
  wants: string;
  duration: string;
  creditsReward: number;
  portfolioOutput: string;
  status: ExchangeStatus;
  direction: 'outgoing' | 'incoming' | 'open';
}

export interface Organisation {
  id: string;
  name: string;
  initials: string;
  sector: string;
  city: string;
  area: string;
  verified: boolean;
  safetyTrained: boolean;
  rating: number;
  activeProjectsCount: number;
}

export interface ProjectListing {
  id: string;
  title: string;
  organisationId: string;
  organisationName: string;
  organisationInitials: string;
  verifiedOrg: boolean;
  category: string;
  paymentPkr: number;
  hourlyRatePkr: number;
  durationWeeks: number;
  requiredSkills: string[];
  location: string;
  workingHoursPerWeek: number;
  daytimeWindow: string;
  arrangement: WorkArrangement;
  positionsAvailable: number;
  deadline: string;
  requiredSkillCredits: number;
  officeDaysTotal: number;
  safarPerDayPkr: number;
  description: string;
  nearHomeArea?: string;
}

export interface ProjectApplication {
  id: string;
  projectId: string;
  applicantId: string;
  applicantName: string;
  applicantAge: number;
  applicantCity: string;
  applicantEducation: string;
  applicantSkills: string[];
  applicantCredits: number;
  appliedDate: string;
  status: ApplicationStatus;
  employerRating?: number;
  employerFeedback?: string;
  deliverableNote?: string;
}

export interface SafarJourneyLog {
  id: string;
  projectId: string;
  projectTitle: string;
  location: string;
  dayLabel: string;
  amountPkr: number;
  status: 'Completed' | 'Scheduled';
  date: string;
}

export interface WalletTransaction {
  id: string;
  title: string;
  type: 'Project Payment' | 'Transport Allowance' | 'Allocation Adjustment';
  date: string;
  amountPkr: number;
  status: 'Completed' | 'Pending';
  note: string;
}

export interface WalletState {
  totalEarningsPkr: number;
  pendingPaymentsPkr: number;
  transportAllowanceReceivedPkr: number;
  allocationPct: {
    spend: number;
    save: number;
    transport: number;
  };
  transactions: WalletTransaction[];
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  category: 'opportunity' | 'application' | 'hunar' | 'wallet' | 'achievement';
}

export interface ProgressionOpportunity {
  id: string;
  title: string;
  organisationName: string;
  type: 'Repeat Project' | 'Part-Time Opportunity';
  paymentSummary: string;
  arrangement: WorkArrangement;
  durationOrHours: string;
  unlockRequirement: string;
  requiresCompletedCount: number;
  requiresMinRating: number;
}
