import React from 'react';
import { motion } from 'motion/react';
import { Award, Check, Lock, Star } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { PROGRESSION_OPPORTUNITIES } from '../../data/mockData';
import { computePathway } from '../../lib/pathway';
import { duration, ease, fadeUp } from '../../lib/motion';
import {
  Button,
  EmptyState,
  LinkButton,
  List,
  Page,
  PageHeader,
  Panel,
  Row,
  Section,
  Stat,
  StatGroup,
  Status,
  Tag,
  cx,
} from '../ui';

function Stepper({ steps, current }: { steps: { label: string; done: boolean }[]; current: number }) {
  return (
    <ol className="relative">
      {steps.map((s, i) => {
        const active = i === current;
        const last = i === steps.length - 1;
        return (
          <motion.li
            key={s.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.slow, ease: ease.out, delay: 0.1 + i * 0.06 }}
            className="relative flex gap-4 pb-6 last:pb-0"
          >
            {!last && (
              <span
                aria-hidden
                className={cx('absolute left-[11px] top-7 bottom-1 w-px', s.done ? 'bg-ink' : 'bg-line')}
              />
            )}
            <span
              className={cx(
                'relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border',
                s.done && 'border-ink bg-ink text-white',
                active && 'border-ink bg-accent',
                !s.done && !active && 'border-line-strong bg-surface'
              )}
            >
              {s.done && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
            </span>
            <div className="pt-0.5">
              <div className={cx('text-sm', s.done || active ? 'font-medium text-ink' : 'text-faint')}>{s.label}</div>
              {active && <div className="mt-0.5 text-[13px] text-muted">You are here</div>}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}

export function AglaQadamView() {
  const { youth, projects, applications, setYouthTab, showToast } = useGenZip();
  const { mine, completed, avgRating, steps, current, performanceScore } = computePathway(youth, applications);
  const ongoing = mine.filter((a) => ['Applied', 'Under Review', 'Shortlisted', 'Accepted'].includes(a.status));

  return (
    <Page>
      <PageHeader
        title="Agla Qadam"
        urdu="اگلا قدم"
        description="Good work builds a verified record. Strong ratings unlock repeat projects and part-time roles with the same partners."
      />

      <motion.div variants={fadeUp}>
        <StatGroup columns={4}>
          <Stat label="Projects completed" value={completed.length} />
          <Stat
            label="Average rating"
            value={avgRating > 0 ? avgRating.toFixed(1) : '—'}
            sub={avgRating > 0 ? 'Out of 5' : 'No ratings yet'}
          />
          <Stat label="In progress" value={ongoing.length} sub="Applied to accepted" />
          <Stat label="Performance score" value={completed.length > 0 ? performanceScore : '—'} sub="Out of 100" />
        </StatGroup>
      </motion.div>

      <div className="grid gap-8 sm:gap-10 lg:grid-cols-[280px_minmax(0,1fr)]">
        <Section title="Pathway">
          <Panel padded>
            <Stepper steps={steps} current={current} />
          </Panel>
        </Section>

        <Section title="What's unlocked" description="Offers open up when you meet their rule.">
          <Panel>
            <List>
              {PROGRESSION_OPPORTUNITIES.map((offer) => {
                const unlocked = completed.length >= offer.requiresCompletedCount && avgRating >= offer.requiresMinRating;
                return (
                  <Row
                    key={offer.id}
                    title={offer.title}
                    meta={`${offer.organisationName} · ${offer.type} · ${offer.arrangement}`}
                    trailing={
                      unlocked ? (
                        <Button size="sm" onClick={() => showToast(`Interest sent for "${offer.title}"`)}>
                          Express interest
                        </Button>
                      ) : (
                        <Lock className="h-4 w-4 text-faint" strokeWidth={1.75} aria-label="Locked" />
                      )
                    }
                  >
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px]">
                      <span className="font-medium">{offer.paymentSummary}</span>
                      <span className="text-muted">{offer.durationOrHours}</span>
                    </div>
                    {!unlocked && <p className="mt-1.5 text-[13px] text-faint">Unlocks with: {offer.unlockRequirement}</p>}
                  </Row>
                );
              })}
            </List>
          </Panel>
        </Section>
      </div>

      <Section
        title="Work history"
        description="Ratings and feedback from employers."
        action={<LinkButton onClick={() => setYouthTab('explore')}>Find projects</LinkButton>}
      >
        <Panel>
          {completed.length === 0 ? (
            <EmptyState>Finish a project in Pehla Qadam and its rating and feedback will show here.</EmptyState>
          ) : (
            <List>
              {completed.map((app) => {
                const proj = projects.find((p) => p.id === app.projectId);
                return (
                  <Row
                    key={app.id}
                    title={proj?.title ?? 'Completed project'}
                    meta={`${proj?.organisationName ?? ''} · ${app.appliedDate}`}
                    trailing={
                      app.employerRating ? (
                        <span className="tabular inline-flex items-center gap-1 text-sm font-medium">
                          <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                          {app.employerRating.toFixed(1)}
                        </span>
                      ) : (
                        <Status tone="positive">Completed</Status>
                      )
                    }
                  >
                    {app.employerFeedback && (
                      <p className="mt-2 text-[13px] leading-relaxed text-muted">“{app.employerFeedback}”</p>
                    )}
                  </Row>
                );
              })}
            </List>
          )}
        </Panel>
      </Section>

      <div className="grid gap-8 sm:gap-10 lg:grid-cols-2">
        <Section title="Badges">
          <Panel>
            <List>
              {youth.achievements.map((b) => (
                <Row
                  key={b.id}
                  leading={
                    <span
                      className={cx(
                        'flex h-9 w-9 items-center justify-center rounded-full',
                        b.unlocked ? 'bg-accent-soft text-ink' : 'bg-subtle text-faint'
                      )}
                    >
                      <Award className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </span>
                  }
                  title={<span className={b.unlocked ? undefined : 'text-muted'}>{b.title}</span>}
                  meta={b.description}
                  trailing={b.unlocked && b.unlockedAt ? <span className="text-xs text-faint">{b.unlockedAt}</span> : undefined}
                />
              ))}
            </List>
          </Panel>
        </Section>

        <Section title="Verified skills" description={`${youth.skillsAcquired.length} learned through swaps and projects`}>
          <Panel padded>
            <div className="flex flex-wrap gap-1.5">
              {youth.skillsAcquired.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </Panel>
        </Section>
      </div>
    </Page>
  );
}
