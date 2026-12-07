import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BadgeCheck } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { SKILL_CATEGORIES } from '../../data/mockData';
import { duration, ease, fadeUp } from '../../lib/motion';
import type { WorkArrangement } from '../../types/genzip';
import {
  Avatar,
  Button,
  Chip,
  DefinitionList,
  Field,
  Input,
  LinkButton,
  Page,
  Panel,
  Section,
  Select,
  Slider,
  Status,
  Switch,
} from '../ui';

export function ProfileSettingsView() {
  const { youth, applications, updateYouthProfile, setYouthTab, setMode, resetDemoData } = useGenZip();

  const initial = {
    fullName: youth.fullName,
    age: youth.age,
    city: youth.city,
    area: youth.area,
    education: youth.education,
    availableHoursPerWeek: youth.availableHoursPerWeek,
    preferredArrangement: youth.preferredArrangement,
    accountNotificationsEnabled: youth.accountNotificationsEnabled,
  };
  const [form, setForm] = useState(initial);
  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((f) => ({ ...f, [key]: value }));
  const dirty = (Object.keys(initial) as (keyof typeof initial)[]).some((k) => form[k] !== initial[k]);

  const completed = applications.filter((a) => a.applicantId === youth.id && a.status === 'Completed');
  const unlockedBadges = youth.achievements.filter((a) => a.unlocked).length;

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    updateYouthProfile(form);
  };

  const toggleTeach = (skill: string) => {
    const has = youth.skillsToTeach.includes(skill);
    updateYouthProfile({
      skillsToTeach: has ? youth.skillsToTeach.filter((s) => s !== skill) : [...youth.skillsToTeach, skill],
    });
  };

  return (
    <Page>
      <motion.header variants={fadeUp} className="flex flex-wrap items-center gap-5">
        <Avatar initials={youth.avatarInitials} size="lg" />
        <div className="min-w-0">
          <h1 className="text-[28px] font-semibold leading-tight tracking-[-0.025em]">{youth.fullName}</h1>
          <p className="mt-1 text-[15px] text-muted">
            {youth.age} · {youth.area}, {youth.city} · {youth.education}
          </p>
          {youth.ownNameWalletVerified && (
            <div className="mt-2">
              <Status tone="positive">Own-name account verified</Status>
            </div>
          )}
        </div>
      </motion.header>

      <div className="grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div className="space-y-8 sm:space-y-10">
          <Section title="Details">
            <form onSubmit={save}>
              <Panel padded className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name">
                    <Input required value={form.fullName} onChange={(e) => set('fullName', e.target.value)} />
                  </Field>
                  <Field label="Age">
                    <Input type="number" min={18} max={24} value={form.age} onChange={(e) => set('age', Number(e.target.value))} />
                  </Field>
                  <Field label="City">
                    <Input value={form.city} onChange={(e) => set('city', e.target.value)} />
                  </Field>
                  <Field label="Area">
                    <Input value={form.area} onChange={(e) => set('area', e.target.value)} />
                  </Field>
                  <Field label="Education" className="sm:col-span-2">
                    <Input value={form.education} onChange={(e) => set('education', e.target.value)} />
                  </Field>
                  <Field
                    label="Hours a week" value={form.availableHoursPerWeek}
                    hint="Projects needing more hours than this won't be eligible."
                  >
                    <Slider
                      value={form.availableHoursPerWeek}
                      min={10}
                      max={30}
                      onChange={(v) => set('availableHoursPerWeek', v)}
                      aria-label="Hours a week"
                    />
                  </Field>
                  <Field label="Preferred arrangement">
                    <Select
                      value={form.preferredArrangement}
                      onChange={(e) => set('preferredArrangement', e.target.value as WorkArrangement | 'Any')}
                    >
                      <option value="Hybrid">Hybrid</option>
                      <option value="Remote">Remote</option>
                      <option value="On-site">On-site, daytime</option>
                      <option value="Any">Any safe arrangement</option>
                    </Select>
                  </Field>
                </div>

                <div className="border-t border-line pt-4">
                  <Switch
                    checked={form.accountNotificationsEnabled}
                    onChange={(v) => set('accountNotificationsEnabled', v)}
                    label="Notifications"
                    description="New matching projects, swap requests and payouts."
                  />
                </div>

                <div className="flex items-center justify-end gap-3 border-t border-line pt-4">
                  <AnimatePresence>
                    {dirty && (
                      <motion.span
                        initial={{ opacity: 0, x: 6 }}
                        animate={{ opacity: 1, x: 0, transition: { duration: duration.base, ease: ease.out } }}
                        exit={{ opacity: 0, transition: { duration: duration.fast } }}
                        className="text-[13px] text-muted"
                      >
                        Unsaved changes
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <Button type="submit" disabled={!dirty}>
                    Save
                  </Button>
                </div>
              </Panel>
            </form>
          </Section>

          <Section title="Skills I can teach" description="Tap to add or remove. Changes save straight away.">
            <div className="flex flex-wrap gap-1.5">
              {SKILL_CATEGORIES.map((s) => (
                <Chip key={s} selected={youth.skillsToTeach.includes(s)} onClick={() => toggleTeach(s)}>
                  {s}
                </Chip>
              ))}
            </div>
          </Section>
        </div>

        <div className="space-y-8 sm:space-y-10">
          <Section title="Record" action={<LinkButton onClick={() => setYouthTab('journey')}>View journey</LinkButton>}>
            <Panel padded>
              <DefinitionList
                items={[
                  { label: 'Skill credits', value: `${youth.creditsAvailable} of ${youth.creditsEarnedTotal} earned` },
                  { label: 'Projects completed', value: completed.length },
                  { label: 'Portfolio pieces', value: youth.portfolio.length },
                  { label: 'Badges', value: `${unlockedBadges} of ${youth.achievements.length}` },
                ]}
              />
            </Panel>
          </Section>

          <Section title="Portfolio">
            <Panel>
              <ul className="divide-y divide-line">
                {youth.portfolio.map((p) => (
                  <li key={p.id} className="flex items-start gap-3 px-4 py-3 sm:px-5">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-positive" strokeWidth={1.75} />
                    <div className="min-w-0">
                      <div className="text-sm font-medium">{p.title}</div>
                      <div className="text-[13px] text-muted">
                        {p.skill} · {p.verifiedBy}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>
          </Section>

          <Section title="Demo">
            <Panel padded className="space-y-3">
              <p className="text-[13px] text-muted">
                Switch to the organisation side to review Sana's applications, or start over with fresh sample data.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={() => setMode('admin')}>
                  Organisation view
                </Button>
                <Button variant="danger" size="sm" onClick={resetDemoData}>
                  Reset demo data
                </Button>
              </div>
            </Panel>
          </Section>
        </div>
      </div>
    </Page>
  );
}
