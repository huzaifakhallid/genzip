import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { evaluateFixedEligibility } from '../../data/mockData';
import { greeting, pkr } from '../../lib/format';
import { MODULES } from '../../lib/modules';
import { computePathway, PathwayStep } from '../../lib/pathway';
import { fadeUp, spring } from '../../lib/motion';
import {
  AnimatedNumber,
  Button,
  EmptyState,
  LinkButton,
  List,
  Page,
  Panel,
  Row,
  Section,
  Stat,
  StatGroup,
  Tag,
  Urdu,
  cx,
} from '../ui';

/** Horizontal progress through the pathway steps. */
export function PathwaySteps({ steps, current }: { steps: PathwayStep[]; current: number }) {
  return (
    <ol className="grid gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
      {steps.map((s, i) => {
        const active = i === current;
        return (
          <li key={s.label} className="min-w-0">
            <div className="relative h-1 overflow-hidden rounded-full bg-subtle">
              <motion.div
                className={cx('absolute inset-0 origin-left rounded-full', s.done ? 'bg-ink' : 'bg-accent')}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: s.done ? 1 : active ? 0.4 : 0 }}
                transition={{ ...spring.gentle, delay: 0.15 + i * 0.07 }}
              />
            </div>
            <div
              className={cx(
                'mt-2.5 hidden items-center gap-1.5 text-[13px] sm:flex',
                s.done || active ? 'text-ink' : 'text-faint'
              )}
            >
              {s.done && <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.25} />}
              <span className={cx('truncate', active && 'font-medium')}>{s.label}</span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function YouthHomeView() {
  const { youth, projects, applications, wallet, notifications, setYouthTab, openProject, markAllNotificationsRead } =
    useGenZip();

  const myApps = applications.filter((a) => a.applicantId === youth.id);
  const completedCount = myApps.filter((a) => a.status === 'Completed').length;
  const activeAppsCount = myApps.filter((a) =>
    ['Applied', 'Under Review', 'Shortlisted', 'Accepted'].includes(a.status)
  ).length;
  const balance = wallet.totalEarningsPkr + wallet.transportAllowanceReceivedPkr;
  const firstName = youth.fullName.split(' ')[0];

  const recommended = projects
    .filter((p) => evaluateFixedEligibility(p, youth).eligible && !myApps.some((a) => a.projectId === p.id))
    .slice(0, 3);

  const unread = notifications.filter((n) => !n.read);
  const latest = notifications.slice(0, 3);
  const pathway = computePathway(youth, applications);
  const nextStep = pathway.steps[pathway.current]?.label ?? 'All steps done';

  const moduleHint: Record<string, string> = {
    hunar: `${youth.creditsAvailable} credits`,
    explore: `${projects.length} open`,
    journey: nextStep,
    safar: pkr(wallet.transportAllowanceReceivedPkr),
    hisaab: pkr(balance),
  };

  return (
    <Page>
      {/* Greeting and balance */}
      <motion.section variants={fadeUp} className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <p className="text-[15px] text-muted">{greeting()},</p>
          <h1 className="mt-0.5 text-[32px] font-semibold leading-tight tracking-[-0.03em] sm:text-[40px]">
            {firstName}
          </h1>
          <p className="mt-2 max-w-md text-[15px] text-muted">
            {recommended.length > 0
              ? `${recommended.length} paid project${recommended.length > 1 ? 's' : ''} match your skills and hours this week.`
              : 'Keep swapping skills in Hunar to unlock more paid projects.'}
          </p>
        </div>
        <div className="rounded-xl bg-ink p-5 text-white sm:p-6 lg:min-w-[340px]">
          <div className="text-[13px] text-on-navy">Wallet balance</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-[15px] text-on-navy">PKR</span>
            <AnimatedNumber value={balance} className="tabular text-[40px] font-semibold leading-none tracking-[-0.03em]" />
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3 text-[13px] text-on-navy">
            <span className="tabular">{pkr(wallet.pendingPaymentsPkr)} pending</span>
            <LinkButton inverse onClick={() => setYouthTab('hisaab')}>
              Open Hisaab
            </LinkButton>
          </div>
        </div>
      </motion.section>

      <motion.div variants={fadeUp}>
        <StatGroup columns={4}>
          <Stat label="Skill credits" value={youth.creditsAvailable} sub={`${youth.creditsEarnedTotal} earned in total`} />
          <Stat label="Active applications" value={activeAppsCount} sub="Applied to shortlisted" />
          <Stat label="Projects completed" value={completedCount} sub="Verified by employers" />
          <Stat label="Skills swapped" value={youth.completedExchangesCount} sub="In Hunar Exchange" />
        </StatGroup>
      </motion.div>

      <Section
        title="Your pathway"
        description="Each completed project moves you along. Good ratings unlock repeat work."
        action={<LinkButton onClick={() => setYouthTab('journey')}>View journey</LinkButton>}
      >
        <Panel padded>
          <div className="mb-4 flex items-baseline justify-between gap-3 sm:hidden">
            <span className="text-[13px] text-muted">Next step</span>
            <span className="text-sm font-medium">{nextStep}</span>
          </div>
          <PathwaySteps steps={pathway.steps} current={pathway.current} />
        </Panel>
      </Section>

      <div className="grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Section
          title="Recommended for you"
          description="You meet every fixed rule for these."
          action={<LinkButton onClick={() => setYouthTab('explore')}>All projects</LinkButton>}
        >
          <Panel>
            {recommended.length === 0 ? (
              <EmptyState
                action={
                  <Button variant="secondary" size="sm" onClick={() => setYouthTab('hunar')}>
                    Go to Hunar
                  </Button>
                }
              >
                Nothing you qualify for right now. Earning skill credits opens up more projects.
              </EmptyState>
            ) : (
              <List>
                {recommended.map((p) => (
                  <Row
                    key={p.id}
                    onClick={() => openProject(p.id)}
                    title={p.title}
                    meta={`${p.organisationName} · ${p.durationWeeks} weeks · ${p.arrangement}`}
                    trailing={<span className="tabular text-sm font-medium">{pkr(p.paymentPkr)}</span>}
                  />
                ))}
              </List>
            )}
          </Panel>
        </Section>

        <Section
          title="Updates"
          description={unread.length > 0 ? `${unread.length} unread` : 'All caught up'}
          action={unread.length > 0 ? <LinkButton onClick={markAllNotificationsRead}>Mark all read</LinkButton> : undefined}
        >
          <Panel>
            <List>
              {latest.map((n) => (
                <li key={n.id} className="flex gap-3 px-4 py-3.5 sm:px-5">
                  <span
                    aria-hidden
                    className={cx(
                      'mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300',
                      n.read ? 'bg-transparent' : 'bg-accent'
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium">{n.title}</span>
                      <span className="shrink-0 text-xs text-faint">{n.time}</span>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-[13px] leading-relaxed text-muted">{n.message}</p>
                  </div>
                </li>
              ))}
            </List>
          </Panel>
        </Section>
      </div>

      <Section title="Modules">
        <Panel>
          <List>
            {MODULES.map((m) => {
              const Icon = m.icon;
              return (
                <Row
                  key={m.tab}
                  onClick={() => setYouthTab(m.tab)}
                  leading={
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-subtle">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </span>
                  }
                  title={
                    <span className="flex items-baseline gap-2">
                      {m.name}
                      {m.urdu && <Urdu className="text-sm leading-none text-faint">{m.urdu}</Urdu>}
                    </span>
                  }
                  meta={m.description}
                  trailing={
                    <span className="hidden sm:block">
                      <Tag tone="outline">{moduleHint[m.tab]}</Tag>
                    </span>
                  }
                />
              );
            })}
          </List>
        </Panel>
      </Section>

    </Page>
  );
}
