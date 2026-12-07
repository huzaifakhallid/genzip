import React, { useState } from 'react';
import { Award, CheckCircle2, Save, ShieldCheck, User } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { SKILL_CATEGORIES } from '../../data/mockData';
import { WorkArrangement } from '../../types/genzip';
import {
  Badge,
  Button,
  Card,
  CardHeader,
  CardTitle,
  Chip,
  Field,
  HeroAside,
  HeroSurface,
  Input,
  RangeInput,
  Select,
  cardClass,
  cx,
} from '../ui';

export function ProfileSettingsView() {
  const { youth, projects, applications, updateYouthProfile } = useGenZip();

  const [fullName, setFullName] = useState(youth.fullName);
  const [age, setAge] = useState(youth.age);
  const [city, setCity] = useState(youth.city);
  const [area, setArea] = useState(youth.area);
  const [education, setEducation] = useState(youth.education);
  const [availableHoursPerWeek, setAvailableHoursPerWeek] = useState(
    youth.availableHoursPerWeek
  );
  const [preferredArrangement, setPreferredArrangement] = useState<WorkArrangement | 'Any'>(
    youth.preferredArrangement
  );
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    youth.accountNotificationsEnabled
  );

  const completedApps = applications.filter(
    (a) => a.applicantId === youth.id && a.status === 'Completed'
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateYouthProfile({
      fullName,
      age,
      city,
      area,
      education,
      availableHoursPerWeek,
      preferredArrangement,
      accountNotificationsEnabled: notificationsEnabled,
    });
  };

  const toggleSkillTeach = (skill: string) => {
    const exists = youth.skillsToTeach.includes(skill);
    const next = exists
      ? youth.skillsToTeach.filter((s) => s !== skill)
      : [...youth.skillsToTeach, skill];
    updateYouthProfile({ skillsToTeach: next });
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <HeroSurface className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent font-display text-2xl font-extrabold text-ink">
            {youth.avatarInitials}
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
              <ShieldCheck className="h-3.5 w-3.5" />
              Own-Name Profile · {youth.id}
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold">{youth.fullName}</h2>
            <p className="text-xs text-primary-soft">
              Age {youth.age} · {youth.area}, {youth.city} · {youth.education}
            </p>
          </div>
        </div>
        <HeroAside label="Skill Credits Available" value={`${youth.creditsAvailable} Credits`} />
      </HeroSurface>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Editable Profile & Account Settings Form */}
        <form onSubmit={handleSave} className={cx(cardClass(), 'space-y-4 lg:col-span-7')}>
          <CardHeader icon={<User className="h-4 w-4 text-primary" />} title="Profile & Account Settings" />

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Full Name">
              <Input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </Field>

            <Field label="Age">
              <Input
                type="number"
                min={18}
                max={24}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
              />
            </Field>

            <Field label="City">
              <Input type="text" value={city} onChange={(e) => setCity(e.target.value)} />
            </Field>

            <Field label="Area / Neighbourhood">
              <Input type="text" value={area} onChange={(e) => setArea(e.target.value)} />
            </Field>

            <Field label="Education" className="sm:col-span-2">
              <Input type="text" value={education} onChange={(e) => setEducation(e.target.value)} />
            </Field>

            <Field label={`Weekly Availability (${availableHoursPerWeek} hrs/wk)`}>
              <RangeInput
                min={10}
                max={30}
                value={availableHoursPerWeek}
                onChange={(e) => setAvailableHoursPerWeek(Number(e.target.value))}
                className="mt-2.5"
              />
            </Field>

            <Field label="Preferred Working Arrangement">
              <Select
                value={preferredArrangement}
                onChange={(e) => setPreferredArrangement(e.target.value as WorkArrangement | 'Any')}
              >
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
                <option value="On-site">On-site (Daytime)</option>
                <option value="Any">Any Safe Arrangement</option>
              </Select>
            </Field>
          </div>

          {/* Skills Selector */}
          <div className="pt-1">
            <div className="text-xs font-semibold text-ink">
              Skills You Can Teach / Offer (Click to toggle)
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SKILL_CATEGORIES.map((s) => (
                <Chip key={s} selected={youth.skillsToTeach.includes(s)} onClick={() => toggleSkillTeach(s)}>
                  {s}
                </Chip>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-canvas p-3 text-xs font-semibold text-ink">
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
              className="accent-primary"
            />
            Receive notifications for new matched projects, Hunar swaps, and Hisaab payouts
          </label>

          <Button type="submit" size="md" icon={<Save className="h-4 w-4" />}>
            Save Profile Settings
          </Button>
        </form>

        {/* Portfolio, Project History & Achievements */}
        <div className="space-y-4 lg:col-span-5">
          <Card>
            <CardTitle>Verified Skills Portfolio ({youth.portfolio.length})</CardTitle>
            <div className="mt-3 space-y-2">
              {youth.portfolio.map((p) => (
                <div key={p.id} className="rounded-xl bg-canvas p-3 text-xs">
                  <div className="font-bold text-ink">{p.title}</div>
                  <div className="text-primary">
                    {p.skill} · {p.verifiedBy}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardTitle>Project History ({completedApps.length})</CardTitle>
            <div className="mt-3 space-y-2">
              {completedApps.map((app) => {
                const proj = projects.find((p) => p.id === app.projectId);
                return (
                  <div key={app.id} className="flex items-center justify-between rounded-xl bg-canvas p-3 text-xs">
                    <div>
                      <div className="font-bold text-ink">{proj?.title}</div>
                      <div className="text-ink/70">{proj?.organisationName}</div>
                    </div>
                    <Badge size="md">{app.employerRating || 4.8} ★</Badge>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card>
            <CardTitle>Achievements ({youth.achievements.length})</CardTitle>
            <div className="mt-3 space-y-2">
              {youth.achievements.map((a) => (
                <div key={a.id} className="flex items-center gap-2 rounded-xl bg-canvas p-2.5 text-xs">
                  <Award className="h-4 w-4 shrink-0 text-primary" />
                  <span className="font-semibold text-ink">{a.title}</span>
                  <CheckCircle2 className="ml-auto h-3.5 w-3.5 text-primary" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
