import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Info } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { SAFAR_RATE_PER_DAY_PKR } from '../../data/mockData';
import { pkr } from '../../lib/format';
import { fadeUp } from '../../lib/motion';
import {
  AnimatedNumber,
  Button,
  ChipGroup,
  DefinitionList,
  EmptyState,
  LinkButton,
  List,
  Page,
  PageHeader,
  Panel,
  ProgressBar,
  Row,
  Section,
  Status,
} from '../ui';

const FILTERS = ['All', 'Remote', 'Hybrid', 'Daytime', 'Near home'] as const;
type SafarFilter = (typeof FILTERS)[number];

export function SafarView() {
  const { safarJourneys, wallet, projects, markSafarJourneyCompleted, setYouthTab, openProject } = useGenZip();
  const [filter, setFilter] = useState<SafarFilter>('All');

  const done = safarJourneys.filter((j) => j.status === 'Completed');
  const totalPkr = safarJourneys.reduce((sum, j) => sum + j.amountPkr, 0);
  const releasedPkr = done.reduce((sum, j) => sum + j.amountPkr, 0);
  const pendingPkr = totalPkr - releasedPkr;

  const filtered = projects.filter((p) => {
    if (filter === 'Remote') return p.arrangement === 'Remote';
    if (filter === 'Hybrid') return p.arrangement === 'Hybrid';
    if (filter === 'Daytime') return Boolean(p.daytimeWindow);
    if (filter === 'Near home') return (p.nearHomeArea || '').toLowerCase().includes('gulshan');
    return true;
  });

  return (
    <Page>
      <PageHeader
        title="Safar"
        urdu="سفر"
        description={`${pkr(SAFAR_RATE_PER_DAY_PKR)} for every office day you travel to, paid into Hisaab. Plus filters for remote, daytime and near-home work.`}
      />

      <motion.div variants={fadeUp}>
        <Panel padded>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-[13px] text-muted">Released this project</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-[15px] text-muted">PKR</span>
                <AnimatedNumber value={releasedPkr} className="tabular text-[36px] font-semibold leading-none tracking-[-0.03em]" />
                <span className="tabular text-[15px] text-muted">of {pkr(totalPkr)}</span>
              </div>
            </div>
            <div className="flex gap-8 text-sm">
              <div>
                <div className="text-[13px] text-muted">Still to come</div>
                <div className="tabular mt-0.5 font-medium">{pkr(pendingPkr)}</div>
              </div>
              <div>
                <div className="text-[13px] text-muted">Received overall</div>
                <div className="tabular mt-0.5 font-medium">{pkr(wallet.transportAllowanceReceivedPkr)}</div>
              </div>
            </div>
          </div>
          <ProgressBar
            className="mt-5"
            value={totalPkr ? (releasedPkr / totalPkr) * 100 : 0}
            tone="accent"
            label={`${done.length} of ${safarJourneys.length} office days done`}
          />
          <div className="tabular mt-2 text-[13px] text-muted">
            {done.length} of {safarJourneys.length} office days done
          </div>
        </Panel>
      </motion.div>

      <div className="grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Section
          title="Office days"
          description="Mark a day done after you travel. The allowance moves to your wallet."
          action={<LinkButton onClick={() => setYouthTab('hisaab')}>Open Hisaab</LinkButton>}
        >
          <Panel>
            <List>
              {safarJourneys.map((j) => (
                <Row
                  key={j.id}
                  title={j.dayLabel}
                  meta={`${j.date} · ${j.location}`}
                  trailing={
                    <>
                      <span className="tabular text-sm font-medium">{pkr(j.amountPkr)}</span>
                      <AnimatePresence mode="wait" initial={false}>
                        {j.status === 'Completed' ? (
                          <motion.span
                            key="done"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex w-[104px] justify-end"
                          >
                            <Status tone="positive">Paid</Status>
                          </motion.span>
                        ) : (
                          <motion.span key="todo" exit={{ opacity: 0, scale: 0.95 }} className="inline-flex w-[104px] justify-end">
                            <Button size="sm" variant="secondary" onClick={() => markSafarJourneyCompleted(j.id)}>
                              Mark done
                            </Button>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </>
                  }
                />
              ))}
            </List>
          </Panel>
        </Section>

        <Section title="How it's worked out">
          <Panel padded>
            <DefinitionList
              items={[
                { label: 'Project', value: 'Hybrid, Gulshan-e-Iqbal' },
                { label: 'Hours', value: '10 am – 2 pm' },
                { label: 'Office days', value: safarJourneys.length },
                { label: 'Per day', value: pkr(SAFAR_RATE_PER_DAY_PKR) },
                { label: 'Total support', value: pkr(totalPkr) },
              ]}
            />
            <p className="mt-4 flex gap-2 text-[13px] leading-relaxed text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
              Safar works out allowances and filters projects. It doesn't track location or provide emergency response.
            </p>
          </Panel>
        </Section>
      </div>

      <Section title="Safer ways to work" description="Projects that are remote, hybrid, daytime only or close to home.">
        <div className="space-y-4">
          <ChipGroup label="Commute filter" options={FILTERS} value={filter} onChange={setFilter} />
          <Panel>
            {filtered.length === 0 ? (
              <EmptyState>No projects match this filter.</EmptyState>
            ) : (
              <List>
                <AnimatePresence initial={false}>
                  {filtered.slice(0, 5).map((p) => (
                    <Row
                      key={p.id}
                      animated
                      onClick={() => openProject(p.id)}
                      title={p.title}
                      meta={`${p.arrangement} · ${p.daytimeWindow} · ${p.nearHomeArea || p.location}`}
                      trailing={<span className="tabular text-sm font-medium">{pkr(p.paymentPkr)}</span>}
                    />
                  ))}
                </AnimatePresence>
              </List>
            )}
          </Panel>
        </div>
      </Section>
    </Page>
  );
}
