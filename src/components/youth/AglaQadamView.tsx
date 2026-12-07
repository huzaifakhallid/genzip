import React from 'react';
import { Award, CheckCircle2, Lock, Sparkles, Star } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { PROGRESSION_OPPORTUNITIES } from '../../data/mockData';
import {
  Badge,
  Button,
  Card,
  CardHeader,
  CardTitle,
  EmptyState,
  PageHero,
  StatCard,
  TextButton,
  cx,
} from '../ui';

export function AglaQadamView() {
  const { youth, projects, applications, setYouthTab, showToast } = useGenZip();

  const myApps = applications.filter((a) => a.applicantId === youth.id);
  const completedApps = myApps.filter((a) => a.status === 'Completed');
  const ongoingApps = myApps.filter((a) =>
    ['Shortlisted', 'Accepted', 'Applied', 'Under Review'].includes(a.status)
  );

  const ratedApps = completedApps.filter((a) => typeof a.employerRating === 'number');
  const avgRating =
    ratedApps.length > 0
      ? Number(
          (
            ratedApps.reduce((acc, a) => acc + (a.employerRating || 0), 0) /
            ratedApps.length
          ).toFixed(1)
        )
      : 0;

  const performanceScore = Math.min(100, Math.round(avgRating * 18 + completedApps.length * 8));

  const pathwaySteps = [
    { label: 'First Project', done: myApps.length > 0 },
    { label: 'Project Completed', done: completedApps.length >= 1 },
    { label: 'Verified Experience', done: completedApps.length >= 1 && youth.portfolio.length >= 1 },
    { label: 'Repeat Projects', done: completedApps.length >= 1 && avgRating >= 4.5 },
    { label: 'Part-Time Opportunity', done: completedApps.length >= 2 && avgRating >= 4.7 },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Module 3 · Agla Qadam"
        title="Your next opportunity starts here."
        description="Strong project performance builds verified work history and unlocks repeat projects and verified part-time roles."
      >
        {/* Visual Career Pathway */}
        <div className="mt-6 grid gap-2 sm:grid-cols-5">
          {pathwaySteps.map((step, idx) => (
            <div
              key={step.label}
              className={cx(
                'rounded-2xl border p-3 text-xs transition',
                step.done ? 'border-accent bg-white/15 text-white' : 'border-white/15 bg-white/5 text-primary-soft'
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider">Stage {idx + 1}</span>
                {step.done ? (
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                ) : (
                  <Lock className="h-3.5 w-3.5 opacity-60" />
                )}
              </div>
              <div className="mt-1.5 font-display text-sm font-bold">{step.label}</div>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Performance Summary Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard label="Completed Projects" value={completedApps.length} />
        <StatCard label="Ongoing Applications" value={ongoingApps.length} valueClassName="text-primary" />
        <StatCard
          label="Employer Rating"
          value={
            <span className="flex items-center gap-1">
              {avgRating > 0 ? avgRating : '—'}
              <Star className="h-5 w-5 fill-accent text-accent" />
            </span>
          }
        />
        <StatCard
          label="Performance Score"
          value={completedApps.length > 0 ? `${performanceScore}/100` : '—'}
          valueClassName="text-primary"
        />
      </div>

      {/* Unlocked & Locked Progression Opportunities */}
      <div>
        <CardTitle className="mb-3">Repeat Projects & Part-Time Opportunities</CardTitle>
        <div className="grid gap-4 md:grid-cols-3">
          {PROGRESSION_OPPORTUNITIES.map((offer) => {
            const unlocked =
              completedApps.length >= offer.requiresCompletedCount &&
              avgRating >= offer.requiresMinRating;

            return (
              <div
                key={offer.id}
                className={cx(
                  'flex flex-col justify-between rounded-2xl border p-5 shadow-sm',
                  unlocked ? 'border-primary bg-white' : 'border-primary-soft/40 bg-white/75 opacity-85'
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="brand">{offer.type}</Badge>
                    {unlocked ? (
                      <Badge icon={<Sparkles className="h-3 w-3" />}>Unlocked</Badge>
                    ) : (
                      <Badge tone="muted" icon={<Lock className="h-3 w-3" />}>
                        Locked
                      </Badge>
                    )}
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold text-ink">{offer.title}</h4>
                  <div className="mt-1 text-xs font-medium text-ink/70">
                    {offer.organisationName} · {offer.arrangement}
                  </div>
                  <div className="mt-2 font-display text-sm font-extrabold text-primary">
                    {offer.paymentSummary}
                  </div>
                  <div className="mt-1 text-xs text-ink/65">{offer.durationOrHours}</div>
                </div>

                <div className="mt-4 border-t border-primary-soft/30 pt-3">
                  {unlocked ? (
                    <Button
                      className="w-full"
                      onClick={() => showToast(`Priority interest submitted for "${offer.title}"!`)}
                    >
                      Apply with Verified Track Record
                    </Button>
                  ) : (
                    <div className="text-[11px] font-medium text-ink/70">
                      Unlock rule: <strong>{offer.unlockRequirement}</strong>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project History & Employer Feedback + Achievements */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Project History & Employer Feedback"
            action={<TextButton onClick={() => setYouthTab('explore')}>Find Projects →</TextButton>}
          />
          <div className="mt-3 space-y-3">
            {completedApps.length === 0 ? (
              <EmptyState>
                Complete a project in Pehla Qadam to view employer ratings and feedback here.
              </EmptyState>
            ) : (
              completedApps.map((app) => {
                const proj = projects.find((p) => p.id === app.projectId);
                return (
                  <div key={app.id} className="rounded-xl border border-primary-soft/35 bg-canvas p-4 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-ink">
                        {proj?.title || 'Completed Project'}
                      </span>
                      <Badge size="md" icon={<Star className="h-3 w-3 fill-ink" />}>
                        {app.employerRating || 4.8}
                      </Badge>
                    </div>
                    <div className="mt-0.5 font-medium text-primary">
                      {proj?.organisationName} · {app.appliedDate}
                    </div>
                    {app.employerFeedback && (
                      <p className="mt-2 italic text-ink/80">“{app.employerFeedback}”</p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </Card>

        {/* Achievement Badges & Skills Acquired */}
        <Card className="space-y-4">
          <div>
            <CardTitle>Achievement Badges</CardTitle>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {youth.achievements.map((badge) => (
                <div key={badge.id} className="rounded-xl border border-primary-soft/35 bg-canvas p-3 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-ink">
                    <Award className="h-4 w-4 text-primary" />
                    <span>{badge.title}</span>
                  </div>
                  <p className="mt-1 text-ink/75">{badge.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-ink">
              Verified Skills Acquired ({youth.skillsAcquired.length})
            </h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {youth.skillsAcquired.map((skill) => (
                <Badge key={skill} tone="ink" size="lg">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
