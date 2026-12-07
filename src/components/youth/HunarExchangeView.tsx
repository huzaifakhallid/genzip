import React, { useState } from 'react';
import { Award, BookOpen, CheckCircle2, MapPin, Plus, Send, XCircle } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { SKILL_CATEGORIES } from '../../data/mockData';
import {
  Badge,
  Button,
  Card,
  CardHeader,
  CardTitle,
  Chip,
  EmptyState,
  Field,
  HeroStat,
  Input,
  Modal,
  PageHero,
  SearchInput,
  Select,
  Tabs,
} from '../ui';

type HunarSubTab = 'browse' | 'manage' | 'portfolio';

export function HunarExchangeView() {
  const {
    youth,
    exchanges,
    requestExchange,
    acceptIncomingExchange,
    declineIncomingExchange,
    completeExchange,
    createExchangeListing,
  } = useGenZip();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeSubTab, setActiveSubTab] = useState<HunarSubTab>('browse');
  const [showListModal, setShowListModal] = useState(false);

  // Create skill listing form
  const [teachSkill, setTeachSkill] = useState<string>(SKILL_CATEGORIES[2]);
  const [learnSkill, setLearnSkill] = useState<string>(SKILL_CATEGORIES[1]);
  const [duration, setDuration] = useState('2 sessions · 60 mins');
  const [portfolioOutput, setPortfolioOutput] = useState('Peer-Reviewed Design & Copy Sample');

  const incomingRequests = exchanges.filter((e) => e.status === 'Incoming');
  const ongoingOrRequested = exchanges.filter(
    (e) => e.status === 'Ongoing' || e.status === 'Requested'
  );
  const availableExchanges = exchanges.filter((e) => {
    const matchesSearch =
      e.teaches.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.wants.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.peerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || e.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createExchangeListing({
      teaches: teachSkill,
      wants: learnSkill,
      duration,
      portfolioOutput,
    });
    setShowListModal(false);
    setActiveSubTab('manage');
  };

  const creditStats = [
    { label: 'Total Credits Earned', value: youth.creditsEarnedTotal, highlight: true },
    { label: 'Credits Available', value: youth.creditsAvailable, highlight: true },
    { label: 'Completed Exchanges', value: youth.completedExchangesCount },
    { label: 'Skills Learned', value: youth.skillsAcquired.length },
    { label: 'Skills Taught', value: youth.skillsToTeach.length },
    { label: 'Portfolio Items', value: youth.portfolio.length },
  ];

  return (
    <div className="space-y-6">
      <PageHero
        eyebrow="Module 1 · Hunar Exchange"
        title="Learn one skill. Teach another. Earn credits."
        description="Build verified skills and a portfolio through peer-to-peer exchanges — zero course fees. Skill credits unlock paid Pehla Qadam opportunities."
        aside={
          <Button
            variant="accent"
            size="md"
            icon={<Plus className="h-4 w-4" />}
            onClick={() => setShowListModal(true)}
          >
            List a Skill to Teach
          </Button>
        }
      >
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {creditStats.map((stat) => (
            <HeroStat key={stat.label} label={stat.label} value={stat.value} highlight={stat.highlight} />
          ))}
        </div>
      </PageHero>

      {/* Sub-Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs
          value={activeSubTab}
          onChange={setActiveSubTab}
          items={[
            { id: 'browse', label: `Browse Skills & Learners (${availableExchanges.length})` },
            {
              id: 'manage',
              label: `Requests & Ongoing (${incomingRequests.length + ongoingOrRequested.length})`,
            },
            { id: 'portfolio', label: `Verified Portfolio (${youth.portfolio.length})` },
          ]}
        />

        <div className="text-xs text-ink/75">
          <strong>Teaching:</strong> {youth.skillsToTeach.join(', ')} ·{' '}
          <strong>Learning:</strong> {youth.skillsToLearn.join(', ')}
        </div>
      </div>

      {activeSubTab === 'browse' && (
        <div className="space-y-4">
          {/* Search & Category Filters */}
          <Card padding="sm">
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search skills to learn, skills to teach, or peer name..."
            />
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['All', ...SKILL_CATEGORIES].map((cat) => (
                <Chip
                  key={cat}
                  selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Chip>
              ))}
            </div>
          </Card>

          {/* Exchange Marketplace Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {availableExchanges.map((ex) => (
              <Card key={ex.id} padding="sm" className="flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <CardTitle>
                        {ex.peerName}, {ex.peerAge}
                      </CardTitle>
                      <div className="flex items-center gap-1 text-xs text-ink/65">
                        <MapPin className="h-3 w-3 text-primary" /> {ex.peerCity}
                      </div>
                    </div>
                    <Badge size="md">+{ex.creditsReward} Credits</Badge>
                  </div>

                  <div className="space-y-1.5 rounded-xl bg-canvas p-3 text-xs">
                    <div>
                      <span className="font-semibold text-primary">Teaches: </span>
                      <span className="font-semibold text-ink">{ex.teaches}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-ink">Wants to learn: </span>
                      <span className="text-ink/80">{ex.wants}</span>
                    </div>
                    <div className="text-ink/60">{ex.duration}</div>
                  </div>

                  <div className="flex items-start gap-1.5 text-xs text-ink/80">
                    <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                    <span>
                      Portfolio output: <strong>{ex.portfolioOutput}</strong>
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  {ex.status === 'Available' && (
                    <Button
                      size="md"
                      className="w-full"
                      icon={<Send className="h-3.5 w-3.5" />}
                      onClick={() => requestExchange(ex.id)}
                    >
                      Send Skill-Exchange Request
                    </Button>
                  )}
                  {ex.status === 'Requested' && (
                    <Button
                      variant="accent"
                      size="md"
                      className="w-full"
                      onClick={() => acceptIncomingExchange(ex.id)}
                    >
                      Requested · Simulate Peer Accept
                    </Button>
                  )}
                  {ex.status === 'Incoming' && (
                    <div className="flex gap-2">
                      <Button className="flex-1" onClick={() => acceptIncomingExchange(ex.id)}>
                        Accept
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => declineIncomingExchange(ex.id)}
                      >
                        Decline
                      </Button>
                    </div>
                  )}
                  {ex.status === 'Ongoing' && (
                    <Button
                      variant="dark"
                      size="md"
                      className="w-full"
                      icon={<CheckCircle2 className="h-3.5 w-3.5" />}
                      onClick={() => completeExchange(ex.id)}
                    >
                      Mark Completed (+{ex.creditsReward} Credits)
                    </Button>
                  )}
                  {ex.status === 'Completed' && (
                    <div className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-canvas px-4 py-2 text-xs font-bold text-primary">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Completed & Verified ✓
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'manage' && (
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Incoming Requests */}
          <Card>
            <CardTitle>Incoming Exchange Requests ({incomingRequests.length})</CardTitle>
            <div className="mt-3 space-y-3">
              {incomingRequests.length === 0 ? (
                <EmptyState>No pending incoming requests right now.</EmptyState>
              ) : (
                incomingRequests.map((ex) => (
                  <div key={ex.id} className="rounded-xl border border-primary-soft/40 bg-canvas p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-ink">
                        {ex.peerName} ({ex.peerCity})
                      </span>
                      <Badge size="md">+{ex.creditsReward} Credits</Badge>
                    </div>
                    <p className="mt-1 text-ink/80">
                      Offers <strong>{ex.teaches}</strong> in exchange for <strong>{ex.wants}</strong> ({ex.duration}).
                    </p>
                    <div className="mt-3 flex gap-2">
                      <Button
                        icon={<CheckCircle2 className="h-3.5 w-3.5" />}
                        onClick={() => acceptIncomingExchange(ex.id)}
                      >
                        Accept Request
                      </Button>
                      <Button
                        variant="outline"
                        icon={<XCircle className="h-3.5 w-3.5" />}
                        onClick={() => declineIncomingExchange(ex.id)}
                      >
                        Decline
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>

          {/* Ongoing & Outgoing */}
          <Card>
            <CardTitle>Ongoing & Requested Exchanges ({ongoingOrRequested.length})</CardTitle>
            <div className="mt-3 space-y-3">
              {ongoingOrRequested.length === 0 ? (
                <EmptyState>Send or accept an exchange request to track it here.</EmptyState>
              ) : (
                ongoingOrRequested.map((ex) => (
                  <div key={ex.id} className="rounded-xl border border-primary-soft/40 bg-canvas p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-ink">{ex.peerName}</span>
                      <Badge tone="soft" size="md">
                        {ex.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-ink/80">
                      {ex.teaches} ↔ {ex.wants} · Deliverable: <strong>{ex.portfolioOutput}</strong>
                    </p>
                    <div className="mt-3 flex gap-2">
                      {ex.status === 'Requested' && (
                        <Button variant="accent" onClick={() => acceptIncomingExchange(ex.id)}>
                          Simulate Peer Acceptance
                        </Button>
                      )}
                      {ex.status === 'Ongoing' && (
                        <Button
                          icon={<CheckCircle2 className="h-3.5 w-3.5 text-accent" />}
                          onClick={() => completeExchange(ex.id)}
                        >
                          Mark Completed & Award +{ex.creditsReward} Credits
                        </Button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>
      )}

      {activeSubTab === 'portfolio' && (
        <Card>
          <CardHeader
            title={`Verified Skills Portfolio (${youth.portfolio.length})`}
            action={
              <Badge size="md">Progress: {Math.min(100, youth.portfolio.length * 25)}%</Badge>
            }
          />
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {youth.portfolio.map((item) => (
              <div key={item.id} className="rounded-xl border border-primary-soft/35 bg-canvas p-4">
                <div className="flex items-center justify-between">
                  <Badge tone="white">{item.skill}</Badge>
                  <span className="text-[11px] font-medium text-ink/60">{item.date}</span>
                </div>
                <h4 className="mt-2 font-display text-sm font-bold text-ink">{item.title}</h4>
                <p className="mt-1 text-xs text-ink/75">{item.summary}</p>
                <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-primary">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified by {item.verifiedBy}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {showListModal && (
        <Modal size="sm" aria-label="List a Skill Exchange Offer">
          <form onSubmit={handleCreateSubmit} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-ink">List a Skill Exchange Offer</h3>
              <button
                type="button"
                onClick={() => setShowListModal(false)}
                className="text-xs font-semibold text-ink/60 hover:text-ink"
              >
                Close
              </button>
            </div>

            <Field label="Skill You Can Teach">
              <Select value={teachSkill} onChange={(e) => setTeachSkill(e.target.value)}>
                {SKILL_CATEGORIES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </Field>

            <Field label="Skill You Want to Learn">
              <Select value={learnSkill} onChange={(e) => setLearnSkill(e.target.value)}>
                {SKILL_CATEGORIES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </Field>

            <Field label="Session Format">
              <Input type="text" value={duration} onChange={(e) => setDuration(e.target.value)} />
            </Field>

            <Field label="Portfolio Deliverable">
              <Input
                type="text"
                value={portfolioOutput}
                onChange={(e) => setPortfolioOutput(e.target.value)}
              />
            </Field>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setShowListModal(false)}>
                Cancel
              </Button>
              <Button type="submit" icon={<BookOpen className="h-3.5 w-3.5" />}>
                Publish Offer
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
