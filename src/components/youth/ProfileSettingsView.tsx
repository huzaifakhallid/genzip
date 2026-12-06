import React, { useState } from 'react';
import { Award, CheckCircle2, Save, ShieldCheck, User } from 'lucide-react';
import { useGenZip } from '../../context/GenZipContext';
import { SKILL_CATEGORIES } from '../../data/mockData';
import { WorkArrangement } from '../../types/genzip';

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
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#211936] to-[#5932D5] p-6 text-white shadow-lg">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F9D84F] font-display text-2xl font-extrabold text-[#211936]">
            {youth.avatarInitials}
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#F9D84F]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Own-Name Profile · {youth.id}
            </div>
            <h2 className="mt-1 font-display text-2xl font-extrabold">{youth.fullName}</h2>
            <p className="text-xs text-[#B9A2F4]">
              Age {youth.age} · {youth.area}, {youth.city} · {youth.education}
            </p>
          </div>
        </div>
        <div className="rounded-2xl bg-white/10 px-4 py-2.5 text-xs">
          <div className="text-[#B9A2F4]">Skill Credits Available</div>
          <div className="font-display text-xl font-extrabold text-[#F9D84F]">
            {youth.creditsAvailable} Credits
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Editable Profile & Account Settings Form */}
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm lg:col-span-7"
        >
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-[#5932D5]" />
            <h3 className="font-display text-base font-bold text-[#211936]">
              Profile & Account Settings
            </h3>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Full Name</span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              />
            </label>

            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Age</span>
              <input
                type="number"
                min={18}
                max={24}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              />
            </label>

            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">City</span>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              />
            </label>

            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">Area / Neighbourhood</span>
              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              />
            </label>

            <label className="block text-xs sm:col-span-2">
              <span className="font-semibold text-[#211936]">Education</span>
              <input
                type="text"
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              />
            </label>

            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">
                Weekly Availability ({availableHoursPerWeek} hrs/wk)
              </span>
              <input
                type="range"
                min={10}
                max={30}
                value={availableHoursPerWeek}
                onChange={(e) => setAvailableHoursPerWeek(Number(e.target.value))}
                className="mt-2.5 w-full accent-[#5932D5]"
              />
            </label>

            <label className="block text-xs">
              <span className="font-semibold text-[#211936]">
                Preferred Working Arrangement
              </span>
              <select
                value={preferredArrangement}
                onChange={(e) =>
                  setPreferredArrangement(e.target.value as WorkArrangement | 'Any')
                }
                className="mt-1 w-full rounded-xl border border-[#B9A2F4]/60 px-3 py-2 text-sm text-[#211936]"
              >
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
                <option value="On-site">On-site (Daytime)</option>
                <option value="Any">Any Safe Arrangement</option>
              </select>
            </label>
          </div>

          {/* Skills Selector */}
          <div className="pt-1">
            <div className="text-xs font-semibold text-[#211936]">
              Skills You Can Teach / Offer (Click to toggle)
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SKILL_CATEGORIES.map((s) => {
                const active = youth.skillsToTeach.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleSkillTeach(s)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      active
                        ? 'bg-[#5932D5] text-white'
                        : 'bg-[#F5F2FC] text-[#211936] hover:bg-[#B9A2F4]/35'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#F5F2FC] p-3 text-xs font-semibold text-[#211936]">
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
              className="accent-[#5932D5]"
            />
            Receive notifications for new matched projects, Hunar swaps, and Hisaab payouts
          </label>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#5932D5] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#211936]"
          >
            <Save className="h-4 w-4" />
            Save Profile Settings
          </button>
        </form>

        {/* Portfolio, Project History & Achievements */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Verified Skills Portfolio ({youth.portfolio.length})
            </h3>
            <div className="mt-3 space-y-2">
              {youth.portfolio.map((p) => (
                <div key={p.id} className="rounded-xl bg-[#F5F2FC] p-3 text-xs">
                  <div className="font-bold text-[#211936]">{p.title}</div>
                  <div className="text-[#5932D5]">
                    {p.skill} · {p.verifiedBy}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Project History ({completedApps.length})
            </h3>
            <div className="mt-3 space-y-2">
              {completedApps.map((app) => {
                const proj = projects.find((p) => p.id === app.projectId);
                return (
                  <div key={app.id} className="flex items-center justify-between rounded-xl bg-[#F5F2FC] p-3 text-xs">
                    <div>
                      <div className="font-bold text-[#211936]">{proj?.title}</div>
                      <div className="text-[#211936]/70">{proj?.organisationName}</div>
                    </div>
                    <span className="rounded-full bg-[#F9D84F] px-2.5 py-0.5 font-bold text-[#211936]">
                      {app.employerRating || 4.8} ★
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-[#B9A2F4]/40 bg-white p-5 shadow-sm">
            <h3 className="font-display text-base font-bold text-[#211936]">
              Achievements ({youth.achievements.length})
            </h3>
            <div className="mt-3 space-y-2">
              {youth.achievements.map((a) => (
                <div key={a.id} className="flex items-center gap-2 rounded-xl bg-[#F5F2FC] p-2.5 text-xs">
                  <Award className="h-4 w-4 shrink-0 text-[#5932D5]" />
                  <span className="font-semibold text-[#211936]">{a.title}</span>
                  <CheckCircle2 className="ml-auto h-3.5 w-3.5 text-[#5932D5]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
