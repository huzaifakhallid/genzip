import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BadgeCheck, Check, RefreshCw, Send, Sparkles } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { evaluateFixedEligibility } from '../../data/mockData';
import { greeting, pkr } from '../../lib/format';
import { MODULES } from '../../lib/modules';
import { computePathway, PathwayStep } from '../../lib/pathway';
import { spring } from '../../lib/motion';
import { balanceSeries } from '../../lib/series';
import {
  AnimatedNumber,
  Button,
  EmptyState,
  IconTile,
  LinkButton,
  List,
  MetricCard,
  MetricGrid,
  Page,
  PageHero,
  Panel,
  Ring,
  Row,
  Section,
  Sparkline,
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
  const pathwayPct = Math.round((pathway.steps.filter((st) => st.done).length / pathway.steps.length) * 100);
  const series = balanceSeries(wallet);

  const moduleHint: Record<string, string> = {
    hunar: `${youth.creditsAvailable} credits`,
    explore: `${projects.length} open`,
    journey: nextStep,
    safar: pkr(wallet.transportAllowanceReceivedPkr),
    hisaab: pkr(balance),
  };

  return (
    <Page>
      <PageHero
        eyebrow="Youth app · Karachi pilot"
        title={`${greeting()}, ${firstName}`}
        description={
          recommended.length > 0
            ? `${recommended.length} paid project${recommended.length > 1 ? 's' : ''} match your skills and hours this week.`
            : 'Keep swapping skills in Hunar to unlock more paid projects.'
        }
        aside={
          <div className="w-full rounded-xl bg-white/[0.05] p-4 ring-1 ring-white/10 sm:p-5 lg:w-[340px]">
            <div className="flex items-center justify-between text-[13px] text-on-navy">
              <span>Wallet balance</span>
              <LinkButton inverse onClick={() => setYouthTab('hisaab')}>
                Open Hisaab
              </LinkButton>
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-[15px] text-on-navy">PKR</span>
              <AnimatedNumber value={balance} className="tabular text-[36px] font-semibold leading-none tracking-[-0.03em]" />
            </div>
            <Sparkline data={series} height={52} className="mt-4" label="Wallet balance over recent payments" />
            <div className="tabular mt-2 text-[12px] text-on-navy">{pkr(wallet.pendingPaymentsPkr)} on its way</div>
          </div>
        }
        overlap={
          <MetricGrid columns={4}>
            <MetricCard
              icon={Sparkles}
              tone="lemon"
              label="Skill credits"
              value={youth.creditsAvailable}
              sub={`${youth.creditsEarnedTotal} earned in total`}
              onClick={() => setYouthTab('hunar')}
            />
            <MetricCard
              icon={Send}
              label="Active applications"
              value={activeAppsCount}
              sub="Applied to accepted"
              onClick={() => setYouthTab('explore')}
            />
            <MetricCard
              icon={BadgeCheck}
              tone="positive"
              label="Projects completed"
              value={completedCount}
              sub="Verified by employers"
              onClick={() => setYouthTab('journey')}
            />
            <MetricCard
              icon={RefreshCw}
              label="Skills swapped"
              value={youth.completedExchangesCount}
              sub="In Hunar Exchange"
              onClick={() => setYouthTab('hunar')}
            />
          </MetricGrid>
        }
      />

      <Section
        title="Your pathway"
        description="Each completed project moves you along. Good ratings unlock repeat work."
        action={<LinkButton onClick={() => setYouthTab('journey')}>View journey</LinkButton>}
      >
        <Panel padded className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <Ring value={pathwayPct} size={84} stroke={8} label={`${pathwayPct}% of the pathway done`}>
            <span className="tabular text-lg font-semibold">{pathwayPct}%</span>
          </Ring>
          <div className="min-w-0 flex-1">
            <div className="mb-4 flex items-baseline justify-between gap-3">
              <span className="text-[13px] text-muted">Next step</span>
              <span className="text-sm font-medium">{nextStep}</span>
            </div>
            <PathwaySteps steps={pathway.steps} current={pathway.current} />
          </div>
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

      <Section title="Modules" description="Five parts of one path, from first skill to first job.">
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
          {MODULES.map((m, i) => (
            <motion.button
              key={m.tab}
              type="button"
              onClick={() => setYouthTab(m.tab)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              transition={spring.snappy}
              className={cx('group flex flex-col rounded-2xl border border-line bg-surface p-5 text-left shadow-raise transition-shadow duration-200 hover:shadow-card', i < 2 ? 'lg:col-span-3' : 'lg:col-span-2')}
            >
              <div className="flex items-start justify-between">
                <IconTile icon={m.icon} tone={i === 0 ? 'lemon' : i === 4 ? 'navy' : 'glacier'} />
                {m.urdu && <Urdu className="text-lg leading-none text-faint">{m.urdu}</Urdu>}
              </div>
              <div className="mt-5 text-[15px] font-semibold">{m.name}</div>
              <p className="mt-1 flex-1 text-[13px] leading-relaxed text-muted">{m.description}</p>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[13px]">
                <span className="tabular font-medium">{moduleHint[m.tab]}</span>
                <ArrowRight className="h-4 w-4 text-faint transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-ink" />
              </div>
            </motion.button>
          ))}
        </div>
      </Section>
    </Page>
  );
}
