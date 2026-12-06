import React from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Lock,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { PROGRESSION_OPPORTUNITIES } from '../../data/mockData';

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
      {/* Header */}
      <div className="rounded-3xl bg-gradient-to-r from-[#211936] to-[#5932D5] p-6 text-white shadow-lg">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9D84F] px-3 py-1 text-xs font-bold text-[#211936]">
          Module 3 · Agla Qadam
        </span>
        <h2 className="mt-2 font-display text-2xl font-extrabold">
          Your next opportunity starts here.
        </h2>
        <p className="mt-1 max-w-2xl text-sm text-[#B9A2F4]">
          Strong project performance builds verified work history and unlocks repeat projects and verified part-time roles.
        </p>

        {/* Visual Career Pathway */}
        <div className="mt-6 grid gap-2 sm:grid-cols-5">
          {pathwaySteps.map((step, idx) => (
            <div
              key={step.label}
              className={`rounded-2xl border p-3 text-xs transition ${
                step.done
                  ? 'border-[#F9D84F] bg-white/15 text-white'
                  : 'border-white/15 bg-white/5 text-[#B9A2F4]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  Stage {idx + 1}
                </span>
                {step.done ? (
                  <CheckCircle2 className="h-4 w-4 text-[#F9D84F]" />
                ) : (
                  <Lock className="h-3.5 w-3.5 opacity-60" />
                )}
              </div>
              <div className="mt-1.5 font-display text-sm font-bold">{step.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Summary Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 shadow-sm">
          <div className="text-xs font-semibold text-[#211936]/65">Completed Projects</div>
          <div className="mt-1 font-display text-2xl font-extrabold text-[#211936]">
            {completedApps.length}
          </div>
        </div>
        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 shadow-sm">
          <div className="text-xs font-semibold text-[#211936]/65">Ongoing Applications</div>
          <div className="mt-1 font-display text-2xl font-extrabold text-[#5932D5]">
            {ongoingApps.length}
          </div>
        </div>
        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 shadow-sm">
          <div className="text-xs font-semibold text-[#211936]/65">Employer Rating</div>
          <div className="mt-1 flex items-center gap-1 font-display text-2xl font-extrabold text-[#211936]">
            {avgRating > 0 ? avgRating : '—'}
            <Star className="h-5 w-5 fill-[#F9D84F] text-[#F9D84F]" />
          </div>
        </div>
        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 shadow-sm">
          <div className="text-xs font-semibold text-[#211936]/65">Performance Score</div>
          <div className="mt-1 font-display text-2xl font-extrabold text-[#5932D5]">
            {completedApps.length > 0 ? `${performanceScore}/100` : '—'}
          </div>
        </div>
      </div>

      {/* Unlocked & Locked Progression Opportunities */}
      <div>
        <h3 className="mb-3 font-display text-base font-bold text-[#211936]">
          Repeat Projects & Part-Time Opportunities
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {PROGRESSION_OPPORTUNITIES.map((offer) => {
            const unlocked =
              completedApps.length >= offer.requiresCompletedCount &&
              avgRating >= offer.requiresMinRating;

            return (
              <div
                key={offer.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 shadow-sm ${
                  unlocked
                    ? 'border-[#5932D5] bg-white'
                    : 'border-[#B9A2F4]/40 bg-white/75 opacity-85'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F5F2FC] px-2.5 py-0.5 text-[11px] font-bold text-[#5932D5]">
                      {offer.type}
                    </span>
                    {unlocked ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F9D84F] px-2.5 py-0.5 text-[11px] font-bold text-[#211936]">
                        <Sparkles className="h-3 w-3" /> Unlocked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F2FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#211936]/60">
                        <Lock className="h-3 w-3" /> Locked
                      </span>
                    )}
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold text-[#211936]">
                    {offer.title}
                  </h4>
                  <div className="mt-1 text-xs font-medium text-[#211936]/70">
                    {offer.organisationName} · {offer.arrangement}
                  </div>
                  <div className="mt-2 font-display text-sm font-extrabold text-[#5932D5]">
                    {offer.paymentSummary}
                  </div>
                  <div className="mt-1 text-xs text-[#211936]/65">{offer.durationOrHours}</div>
                </div>

                <div className="mt-4 border-t border-[#B9A2F4]/30 pt-3">
                  {unlocked ? (
                    <button
                      onClick={() =>
                        showToast(`Priority interest submitted for "${offer.title}"!`)
                      }
                      className="w-full rounded-xl bg-[#5932D5] px-4 py-2 text-xs font-bold text-white hover:bg-[#211936]"
                    >
                      Apply with Verified Track Record
                    </button>
                  ) : (
                    <div className="text-[11px] font-medium text-[#211936]/70">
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
        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Project History & Employer Feedback
            </h3>
            <button
              onClick={() => setYouthTab('explore')}
              className="text-xs font-semibold text-[#5932D5] hover:underline"
            >
              Find Projects →
            </button>
          </div>
          <div className="mt-3 space-y-3">
            {completedApps.length === 0 ? (
              <div className="rounded-xl bg-[#F5F2FC] p-4 text-xs text-[#211936]/70">
                Complete a project in Pehla Qadam to view employer ratings and feedback here.
              </div>
            ) : (
              completedApps.map((app) => {
                const proj = projects.find((p) => p.id === app.projectId);
                return (
                  <div
                    key={app.id}
                    className="rounded-xl border border-[#B9A2F4]/35 bg-[#F5F2FC] p-4 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[#211936]">
                        {proj?.title || 'Completed Project'}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F9D84F] px-2.5 py-0.5 font-bold text-[#211936]">
                        <Star className="h-3 w-3 fill-[#211936]" /> {app.employerRating || 4.8}
                      </span>
                    </div>
                    <div className="mt-0.5 font-medium text-[#5932D5]">
                      {proj?.organisationName} · {app.appliedDate}
                    </div>
                    {app.employerFeedback && (
                      <p className="mt-2 italic text-[#211936]/80">“{app.employerFeedback}”</p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Achievement Badges & Skills Acquired */}
        <div className="space-y-4 rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
          <div>
            <h3 className="font-display text-base font-bold text-[#211936]">
              Achievement Badges
            </h3>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {youth.achievements.map((badge) => (
                <div
                  key={badge.id}
                  className="rounded-xl border border-[#B9A2F4]/35 bg-[#F5F2FC] p-3 text-xs"
                >
                  <div className="flex items-center gap-1.5 font-bold text-[#211936]">
                    <Award className="h-4 w-4 text-[#5932D5]" />
                    <span>{badge.title}</span>
                  </div>
                  <p className="mt-1 text-[#211936]/75">{badge.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#211936]">
              Verified Skills Acquired ({youth.skillsAcquired.length})
            </h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {youth.skillsAcquired.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-[#211936] px-3 py-1 text-xs font-semibold text-[#F9D84F]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
