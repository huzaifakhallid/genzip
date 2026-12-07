import type { ProjectApplication, YouthProfile } from '../types/genzip';

export interface PathwayStep {
  label: string;
  done: boolean;
}

/** Where the youth is on the work pathway, from their applications and ratings. */
export function computePathway(youth: YouthProfile, applications: ProjectApplication[]) {
  const mine = applications.filter((a) => a.applicantId === youth.id);
  const completed = mine.filter((a) => a.status === 'Completed');
  const rated = completed.filter((a) => typeof a.employerRating === 'number');
  const avgRating =
    rated.length > 0 ? Number((rated.reduce((sum, a) => sum + (a.employerRating ?? 0), 0) / rated.length).toFixed(1)) : 0;

  const steps: PathwayStep[] = [
    { label: 'First project', done: mine.length > 0 },
    { label: 'Project completed', done: completed.length >= 1 },
    { label: 'Verified experience', done: completed.length >= 1 && youth.portfolio.length >= 1 },
    { label: 'Repeat projects', done: completed.length >= 1 && avgRating >= 4.5 },
    { label: 'Part-time role', done: completed.length >= 2 && avgRating >= 4.7 },
  ];
  // The first step not yet done; steps.length when all are done.
  const current = steps.findIndex((s) => !s.done);

  return {
    mine,
    completed,
    avgRating,
    steps,
    current: current === -1 ? steps.length : current,
    performanceScore: Math.min(100, Math.round(avgRating * 18 + completed.length * 8)),
  };
}
