import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BadgeCheck, Plus } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { SKILL_CATEGORIES } from '../../data/mockData';
import { fadeUp } from '../../lib/motion';
import type { HunarExchangeItem } from '../../types/genzip';
import {
  Avatar,
  Button,
  ChipGroup,
  EmptyState,
  Field,
  Input,
  List,
  Page,
  PageHeader,
  Panel,
  Row,
  SearchInput,
  Section,
  SegmentedControl,
  Select,
  Sheet,
  Stat,
  StatGroup,
  Status,
  Tag,
} from '../ui';

type HunarView = 'browse' | 'requests' | 'portfolio';

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function ExchangeActions({ ex }: { ex: HunarExchangeItem }) {
  const { requestExchange, acceptIncomingExchange, declineIncomingExchange, completeExchange } = useGenZip();
  switch (ex.status) {
    case 'Available':
      return (
        <Button size="sm" variant="secondary" onClick={() => requestExchange(ex.id)}>
          Request
        </Button>
      );
    case 'Requested':
      return (
        <>
          <span className="hidden sm:block">
            <Status tone="warning">Requested</Status>
          </span>
          <Button size="sm" variant="ghost" onClick={() => acceptIncomingExchange(ex.id)} title="Demo: pretend the peer accepted">
            Simulate accept
          </Button>
        </>
      );
    case 'Incoming':
      return (
        <>
          <Button size="sm" variant="ghost" onClick={() => declineIncomingExchange(ex.id)}>
            Decline
          </Button>
          <Button size="sm" onClick={() => acceptIncomingExchange(ex.id)}>
            Accept
          </Button>
        </>
      );
    case 'Ongoing':
      return (
        <Button size="sm" onClick={() => completeExchange(ex.id)}>
          Complete · +{ex.creditsReward}
        </Button>
      );
    default:
      return <Status tone="positive">Completed</Status>;
  }
}

function ExchangeRow({ ex }: { ex: HunarExchangeItem }) {
  return (
    <Row
      animated
      leading={<Avatar initials={initials(ex.peerName)} tone="soft" />}
      title={
        <span>
          {ex.teaches}
          <span className="font-normal text-muted"> for </span>
          {ex.wants}
        </span>
      }
      meta={`${ex.peerName}, ${ex.peerAge} · ${ex.peerCity} · ${ex.duration}`}
      trailing={<ExchangeActions ex={ex} />}
    >
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <Tag tone="accent">+{ex.creditsReward} credits</Tag>
        <Tag tone="outline">{ex.portfolioOutput}</Tag>
      </div>
    </Row>
  );
}

function OfferSkillSheet({ open, onClose, onCreated }: { open: boolean; onClose: () => void; onCreated: () => void }) {
  const { youth, createExchangeListing } = useGenZip();
  const [teaches, setTeaches] = useState<string>(youth.skillsToTeach[0] ?? SKILL_CATEGORIES[2]);
  const [wants, setWants] = useState<string>(youth.skillsToLearn[0] ?? SKILL_CATEGORIES[1]);
  const [sessions, setSessions] = useState('2 sessions · 60 mins');
  const [output, setOutput] = useState('Peer-reviewed design and copy sample');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    createExchangeListing({ teaches, wants, duration: sessions, portfolioOutput: output });
    onCreated();
  };

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Offer a skill"
      description="Peers who want what you teach can send you a request."
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="offer-skill">
            Publish offer
          </Button>
        </>
      }
    >
      <form id="offer-skill" onSubmit={submit} className="space-y-4">
        <Field label="I can teach">
          <Select value={teaches} onChange={(e) => setTeaches(e.target.value)}>
            {SKILL_CATEGORIES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
        </Field>
        <Field label="I want to learn">
          <Select value={wants} onChange={(e) => setWants(e.target.value)}>
            {SKILL_CATEGORIES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
        </Field>
        <Field label="Sessions">
          <Input value={sessions} onChange={(e) => setSessions(e.target.value)} required />
        </Field>
        <Field label="Portfolio piece" hint="What you'll both have to show at the end.">
          <Input value={output} onChange={(e) => setOutput(e.target.value)} required />
        </Field>
      </form>
    </Sheet>
  );
}

export function HunarExchangeView() {
  const { youth, exchanges } = useGenZip();
  const [view, setView] = useState<HunarView>('browse');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [offerOpen, setOfferOpen] = useState(false);

  const incoming = exchanges.filter((e) => e.status === 'Incoming');
  const inProgress = exchanges.filter((e) => e.status === 'Ongoing' || e.status === 'Requested');
  const q = query.trim().toLowerCase();
  const browse = exchanges.filter(
    (e) =>
      e.status !== 'Incoming' &&
      (category === 'All' || e.category === category) &&
      (!q || [e.teaches, e.wants, e.peerName].some((s) => s.toLowerCase().includes(q)))
  );

  return (
    <Page>
      <PageHeader
        title="Hunar Exchange"
        urdu="ہنر"
        description="Teach one skill, learn another. Every finished swap earns credits and a portfolio piece, and credits unlock paid projects."
        actions={
          <Button onClick={() => setOfferOpen(true)} icon={<Plus className="h-4 w-4" />}>
            Offer a skill
          </Button>
        }
      />

      <motion.div variants={fadeUp}>
        <StatGroup columns={4}>
          <Stat label="Credits available" value={youth.creditsAvailable} sub={`${youth.creditsEarnedTotal} earned in total`} />
          <Stat label="Swaps completed" value={youth.completedExchangesCount} />
          <Stat label="Skills learned" value={youth.skillsAcquired.length} sub={youth.skillsAcquired.slice(0, 2).join(', ')} />
          <Stat label="Portfolio pieces" value={youth.portfolio.length} sub="Verified by peers" />
        </StatGroup>
      </motion.div>

      <motion.div variants={fadeUp}>
        <SegmentedControl
          label="Show"
          value={view}
          onChange={setView}
          options={[
            { value: 'browse', label: 'Browse' },
            { value: 'requests', label: 'Requests', count: incoming.length + inProgress.length },
            { value: 'portfolio', label: 'Portfolio', count: youth.portfolio.length },
          ]}
        />
      </motion.div>

      {view === 'browse' && (
        <motion.div variants={fadeUp} className="space-y-4">
          <SearchInput value={query} onChange={setQuery} placeholder="Search skills or people" aria-label="Search swaps" />
          <ChipGroup label="Category" options={['All', ...SKILL_CATEGORIES]} value={category} onChange={setCategory} />
          <Panel>
            {browse.length === 0 ? (
              <EmptyState>No swaps match. Try another category, or offer a skill of your own.</EmptyState>
            ) : (
              <List>
                <AnimatePresence initial={false}>
                  {browse.map((ex) => (
                    <ExchangeRow key={ex.id} ex={ex} />
                  ))}
                </AnimatePresence>
              </List>
            )}
          </Panel>
        </motion.div>
      )}

      {view === 'requests' && (
        <>
          <Section title="Waiting for you" description="Peers who asked to swap with you.">
            <Panel>
              {incoming.length === 0 ? (
                <EmptyState>No new requests.</EmptyState>
              ) : (
                <List>
                  <AnimatePresence initial={false}>
                    {incoming.map((ex) => (
                      <ExchangeRow key={ex.id} ex={ex} />
                    ))}
                  </AnimatePresence>
                </List>
              )}
            </Panel>
          </Section>
          <Section title="In progress">
            <Panel>
              {inProgress.length === 0 ? (
                <EmptyState
                  action={
                    <Button variant="secondary" size="sm" onClick={() => setView('browse')}>
                      Browse swaps
                    </Button>
                  }
                >
                  Nothing in progress.
                </EmptyState>
              ) : (
                <List>
                  <AnimatePresence initial={false}>
                    {inProgress.map((ex) => (
                      <ExchangeRow key={ex.id} ex={ex} />
                    ))}
                  </AnimatePresence>
                </List>
              )}
            </Panel>
          </Section>
        </>
      )}

      {view === 'portfolio' && (
        <motion.div variants={fadeUp}>
          <Panel>
            {youth.portfolio.length === 0 ? (
              <EmptyState>Finish a swap to add your first verified piece.</EmptyState>
            ) : (
              <List>
                {youth.portfolio.map((item) => (
                  <Row
                    key={item.id}
                    title={item.title}
                    meta={`${item.skill} · Verified by ${item.verifiedBy} · ${item.date}`}
                    trailing={<BadgeCheck className="h-5 w-5 text-positive" strokeWidth={1.75} aria-label="Verified" />}
                  >
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{item.summary}</p>
                  </Row>
                ))}
              </List>
            )}
          </Panel>
        </motion.div>
      )}

      <OfferSkillSheet
        open={offerOpen}
        onClose={() => setOfferOpen(false)}
        onCreated={() => {
          setOfferOpen(false);
          setView('requests');
        }}
      />
    </Page>
  );
}
