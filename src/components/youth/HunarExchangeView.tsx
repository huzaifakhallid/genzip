import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  Send,
  XCircle,
} from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { SKILL_CATEGORIES } from '../../data/mockData';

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
  const [activeSubTab, setActiveSubTab] = useState<'browse' | 'manage' | 'portfolio'>('browse');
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

  return (
    <div className="space-y-6">
      {/* Module Hero */}
      <div className="rounded-3xl bg-gradient-to-r from-[#211936] to-[#5932D5] p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9D84F] px-3 py-1 text-xs font-bold text-[#211936]">
              Module 1 · Hunar Exchange
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold">
              Learn one skill. Teach another. Earn credits.
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#B9A2F4]">
              Build verified skills and a portfolio through peer-to-peer exchanges — zero course fees. Skill credits unlock paid Pehla Qadam opportunities.
            </p>
          </div>
          <button
            onClick={() => setShowListModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F9D84F] px-4 py-2.5 text-xs font-extrabold text-[#211936] shadow-sm transition hover:bg-white"
          >
            <Plus className="h-4 w-4" />
            List a Skill to Teach
          </button>
        </div>

        {/* Visual Credit Dashboard */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'Total Credits Earned', value: youth.creditsEarnedTotal, accent: true },
            { label: 'Credits Available', value: youth.creditsAvailable, accent: true },
            { label: 'Completed Exchanges', value: youth.completedExchangesCount },
            { label: 'Skills Learned', value: youth.skillsAcquired.length },
            { label: 'Skills Taught', value: youth.skillsToTeach.length },
            { label: 'Portfolio Items', value: youth.portfolio.length },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-white/10 p-3 ring-1 ring-white/10">
              <div className="text-[11px] text-[#B9A2F4]">{stat.label}</div>
              <div
                className={`mt-0.5 font-display text-xl font-extrabold ${
                  stat.accent ? 'text-[#F9D84F]' : 'text-white'
                }`}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sub-Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveSubTab('browse')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeSubTab === 'browse'
                ? 'bg-[#5932D5] text-white shadow-sm'
                : 'bg-white text-[#211936] ring-1 ring-[#B9A2F4]/40 hover:bg-[#F5F2FC]'
            }`}
          >
            Browse Skills & Learners ({availableExchanges.length})
          </button>
          <button
            onClick={() => setActiveSubTab('manage')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeSubTab === 'manage'
                ? 'bg-[#5932D5] text-white shadow-sm'
                : 'bg-white text-[#211936] ring-1 ring-[#B9A2F4]/40 hover:bg-[#F5F2FC]'
            }`}
          >
            Requests & Ongoing ({incomingRequests.length + ongoingOrRequested.length})
          </button>
          <button
            onClick={() => setActiveSubTab('portfolio')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeSubTab === 'portfolio'
                ? 'bg-[#5932D5] text-white shadow-sm'
                : 'bg-white text-[#211936] ring-1 ring-[#B9A2F4]/40 hover:bg-[#F5F2FC]'
            }`}
          >
            Verified Portfolio ({youth.portfolio.length})
          </button>
        </div>

        {/* User Skill Summary */}
        <div className="text-xs text-[#211936]/75">
          <strong>Teaching:</strong> {youth.skillsToTeach.join(', ')} ·{' '}
          <strong>Learning:</strong> {youth.skillsToLearn.join(', ')}
        </div>
      </div>

      {activeSubTab === 'browse' && (
        <div className="space-y-4">
          {/* Search & Category Filters */}
          <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 shadow-sm">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5932D5]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills to learn, skills to teach, or peer name..."
                className="w-full rounded-xl border border-[#B9A2F4]/50 bg-[#F5F2FC] py-2.5 pl-10 pr-4 text-sm text-[#211936] focus:border-[#5932D5] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {['All', ...SKILL_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-[#5932D5] text-white'
                      : 'bg-[#F5F2FC] text-[#211936] hover:bg-[#B9A2F4]/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Exchange Marketplace Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {availableExchanges.map((ex) => (
              <div
                key={ex.id}
                className="flex flex-col justify-between rounded-2xl border border-[#B9A2F4]/40 bg-white p-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-display text-base font-bold text-[#211936]">
                        {ex.peerName}, {ex.peerAge}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-[#211936]/65">
                        <MapPin className="h-3 w-3 text-[#5932D5]" /> {ex.peerCity}
                      </div>
                    </div>
                    <span className="rounded-full bg-[#F9D84F] px-2.5 py-0.5 text-xs font-bold text-[#211936]">
                      +{ex.creditsReward} Credits
                    </span>
                  </div>

                  <div className="space-y-1.5 rounded-xl bg-[#F5F2FC] p-3 text-xs">
                    <div>
                      <span className="font-semibold text-[#5932D5]">Teaches: </span>
                      <span className="font-semibold text-[#211936]">{ex.teaches}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#211936]">Wants to learn: </span>
                      <span className="text-[#211936]/80">{ex.wants}</span>
                    </div>
                    <div className="text-[#211936]/60">{ex.duration}</div>
                  </div>

                  <div className="flex items-start gap-1.5 text-xs text-[#211936]/80">
                    <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5932D5]" />
                    <span>
                      Portfolio output: <strong>{ex.portfolioOutput}</strong>
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  {ex.status === 'Available' && (
                    <button
                      onClick={() => requestExchange(ex.id)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#5932D5] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#211936]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send Skill-Exchange Request
                    </button>
                  )}
                  {ex.status === 'Requested' && (
                    <button
                      onClick={() => acceptIncomingExchange(ex.id)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#F9D84F] px-4 py-2.5 text-xs font-bold text-[#211936] hover:bg-[#B9A2F4]"
                    >
                      Requested · Simulate Peer Accept
                    </button>
                  )}
                  {ex.status === 'Incoming' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => acceptIncomingExchange(ex.id)}
                        className="flex-1 rounded-xl bg-[#5932D5] px-3 py-2 text-xs font-semibold text-white hover:bg-[#211936]"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => declineIncomingExchange(ex.id)}
                        className="flex-1 rounded-xl border border-[#B9A2F4] px-3 py-2 text-xs font-semibold text-[#211936] hover:bg-[#F5F2FC]"
                      >
                        Decline
                      </button>
                    </div>
                  )}
                  {ex.status === 'Ongoing' && (
                    <button
                      onClick={() => completeExchange(ex.id)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#211936] px-4 py-2.5 text-xs font-semibold text-[#F9D84F] hover:bg-[#5932D5] hover:text-white"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Mark Completed (+{ex.creditsReward} Credits)
                    </button>
                  )}
                  {ex.status === 'Completed' && (
                    <div className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#F5F2FC] px-4 py-2 text-xs font-bold text-[#5932D5]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Completed & Verified ✓
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === 'manage' && (
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Incoming Requests */}
          <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Incoming Exchange Requests ({incomingRequests.length})
            </h3>
            <div className="mt-3 space-y-3">
              {incomingRequests.length === 0 ? (
                <p className="rounded-xl bg-[#F5F2FC] p-4 text-xs text-[#211936]/70">
                  No pending incoming requests right now.
                </p>
              ) : (
                incomingRequests.map((ex) => (
                  <div
                    key={ex.id}
                    className="rounded-xl border border-[#B9A2F4]/40 bg-[#F5F2FC] p-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-[#211936]">
                        {ex.peerName} ({ex.peerCity})
                      </span>
                      <span className="rounded-full bg-[#F9D84F] px-2 py-0.5 font-bold text-[#211936]">
                        +{ex.creditsReward} Credits
                      </span>
                    </div>
                    <p className="mt-1 text-[#211936]/80">
                      Offers <strong>{ex.teaches}</strong> in exchange for <strong>{ex.wants}</strong> ({ex.duration}).
                    </p>
                    <div className="mt-3 flex gap-2">
                      <button
                        onClick={() => acceptIncomingExchange(ex.id)}
                        className="inline-flex items-center gap-1 rounded-xl bg-[#5932D5] px-3.5 py-2 font-semibold text-white hover:bg-[#211936]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" /> Accept Request
                      </button>
                      <button
                        onClick={() => declineIncomingExchange(ex.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-[#B9A2F4] bg-white px-3.5 py-2 font-semibold text-[#211936]"
                      >
                        <XCircle className="h-3.5 w-3.5" /> Decline
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Ongoing & Outgoing */}
          <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Ongoing & Requested Exchanges ({ongoingOrRequested.length})
            </h3>
            <div className="mt-3 space-y-3">
              {ongoingOrRequested.length === 0 ? (
                <p className="rounded-xl bg-[#F5F2FC] p-4 text-xs text-[#211936]/70">
                  Send or accept an exchange request to track it here.
                </p>
              ) : (
                ongoingOrRequested.map((ex) => (
                  <div
                    key={ex.id}
                    className="rounded-xl border border-[#B9A2F4]/40 bg-[#F5F2FC] p-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-[#211936]">
                        {ex.peerName}
                      </span>
                      <span className="rounded-full bg-[#B9A2F4]/40 px-2.5 py-0.5 font-bold text-[#211936]">
                        {ex.status}
                      </span>
                    </div>
                    <p className="mt-1 text-[#211936]/80">
                      {ex.teaches} ↔ {ex.wants} · Deliverable: <strong>{ex.portfolioOutput}</strong>
                    </p>
                    <div className="mt-3 flex gap-2">
                      {ex.status === 'Requested' && (
                        <button
                          onClick={() => acceptIncomingExchange(ex.id)}
                          className="rounded-xl bg-[#F9D84F] px-3.5 py-2 font-bold text-[#211936]"
                        >
                          Simulate Peer Acceptance
                        </button>
                      )}
                      {ex.status === 'Ongoing' && (
                        <button
                          onClick={() => completeExchange(ex.id)}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#5932D5] px-3.5 py-2 font-semibold text-white hover:bg-[#211936]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#F9D84F]" />
                          Mark Completed & Award +{ex.creditsReward} Credits
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'portfolio' && (
        <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Verified Skills Portfolio ({youth.portfolio.length})
            </h3>
            <span className="rounded-full bg-[#F9D84F] px-3 py-0.5 text-xs font-bold text-[#211936]">
              Progress: {Math.min(100, youth.portfolio.length * 25)}%
            </span>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {youth.portfolio.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#B9A2F4]/35 bg-[#F5F2FC] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#5932D5]">
                    {item.skill}
                  </span>
                  <span className="text-[11px] font-medium text-[#211936]/60">{item.date}</span>
                </div>
                <h4 className="mt-2 font-display text-sm font-bold text-[#211936]">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs text-[#211936]/75">{item.summary}</p>
                <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-[#5932D5]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified by {item.verifiedBy}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* List New Skill Modal */}
      {showListModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#211936]/60 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleCreateSubmit}
            className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#211936]">
                List a Skill Exchange Offer
              </h3>
              <button
                type="button"
                onClick={() => setShowListModal(false)}
                className="text-xs font-semibold text-[#211936]/60 hover:text-[#211936]"
              >
                Close
              </button>
            </div>

            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Skill You Can Teach</span>
              <select
                value={teachSkill}
                onChange={(e) => setTeachSkill(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              >
                {SKILL_CATEGORIES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Skill You Want to Learn</span>
              <select
                value={learnSkill}
                onChange={(e) => setLearnSkill(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              >
                {SKILL_CATEGORIES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Session Format</span>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              />
            </label>

            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Portfolio Deliverable</span>
              <input
                type="text"
                value={portfolioOutput}
                onChange={(e) => setPortfolioOutput(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              />
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowListModal(false)}
                className="rounded-xl border border-[#B9A2F4] px-4 py-2 text-xs font-semibold text-[#211936]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5932D5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#211936]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Publish Offer
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
