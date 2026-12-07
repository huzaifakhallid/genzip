import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useGenZip } from '../context/GenZipContext';
import { MODULES } from '../lib/modules';
import { duration, ease, fadeUp, staggerChildren } from '../lib/motion';
import { Button, Urdu, Wordmark } from './ui';

const PILOT_FACTS = [
  { label: 'Where', value: 'Karachi' },
  { label: 'Who', value: '100 youth, aged 18–19' },
  { label: 'Inclusion', value: 'At least 60% young women' },
  { label: 'Scope', value: '5 partners, 90 days' },
];

const HEADLINE = ['A safe, paid first step', 'into work for young', 'Pakistanis.'];

/** One headline line, revealed from behind a mask. */
function MaskedLine({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: '105%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease: ease.out, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function EntryRow({
  index,
  title,
  description,
  onClick,
}: {
  index: string;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-full items-start gap-5 py-6 text-left sm:gap-8"
    >
      <span className="tabular pt-1 text-sm text-faint">{index}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{title}</span>
        <span className="mt-1.5 block max-w-xl text-[15px] leading-relaxed text-muted">{description}</span>
      </span>
      <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-colors duration-200 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
        <ArrowUpRight className="h-[18px] w-[18px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}

export function WelcomeDemoScreen() {
  const { setMode, setYouthTab, setAdminTab } = useGenZip();

  const enterYouth = () => {
    setYouthTab('home');
    setMode('youth');
  };

  const enterAdmin = () => {
    setAdminTab('overview');
    setMode('admin');
  };

  const afterHeadline = 0.12 * HEADLINE.length + 0.25;

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Wordmark />
        <div className="flex items-center gap-5">
          <span className="hidden text-[13px] text-muted sm:inline">JazzWorld × FAST-NUCES</span>
          <Button size="sm" onClick={enterYouth}>
            Open demo
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Hero */}
        <section className="pb-16 pt-14 sm:pb-24 sm:pt-24">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: duration.slow, ease: ease.out }}
            className="text-sm font-medium text-muted"
          >
            Level Up at 18 <span className="mx-1.5 text-line-strong">·</span> Interactive prototype
          </motion.p>

          <div className="mt-5 grid gap-8 xl:grid-cols-[minmax(0,1fr)_440px] xl:items-end xl:gap-16">
            <h1 className="max-w-5xl text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-[64px] lg:text-[80px]">
              {HEADLINE.map((line, i) => (
                <MaskedLine key={line} delay={0.08 + i * 0.12}>
                  {line}
                </MaskedLine>
              ))}
            </h1>

            <motion.div
              initial="hidden"
              animate="show"
              variants={staggerChildren(0.08, afterHeadline)}
              className="max-w-xl xl:pb-3"
            >
              <motion.p variants={fadeUp} className="text-[17px] leading-relaxed text-muted">
                One place for 18 and 19 year olds, especially young women, to build skills, take on vetted paid
                projects, get commute support, and keep their earnings in their own name.
              </motion.p>
              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
                <Button size="lg" onClick={enterYouth} trailingIcon={<ArrowRight className="h-4 w-4" />}>
                  Open the youth app
                </Button>
                <Button size="lg" variant="secondary" onClick={enterAdmin}>
                  Organisation dashboard
                </Button>
              </motion.div>
              <motion.p variants={fadeUp} className="mt-4 text-[13px] text-faint">
                No sign-in. Sample data, saved in this browser.
              </motion.p>
            </motion.div>
          </div>
        </section>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerChildren(0.06)}
        >
          {/* Pilot facts */}
          <motion.dl
            variants={fadeUp}
            className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4"
          >
            {PILOT_FACTS.map((f) => (
              <div key={f.label} className="bg-surface p-5">
                <dt className="text-[13px] text-muted">{f.label}</dt>
                <dd className="mt-1 text-[15px] font-medium">{f.value}</dd>
              </div>
            ))}
          </motion.dl>

          {/* Entry points */}
          <motion.section variants={fadeUp} className="mt-20 sm:mt-28">
            <h2 className="text-sm font-medium text-muted">Two ways in</h2>
            <div className="mt-2 divide-y divide-line border-y border-line">
              <EntryRow
                index="01"
                title="Youth app"
                description="A sample account for Sana, 18, in Karachi. Swap skills, check eligibility for paid projects, track commute allowance and manage an own-name wallet."
                onClick={enterYouth}
              />
              <EntryRow
                index="02"
                title="Organisation dashboard"
                description="Verify partners, publish 2–6 week projects, review applicants and follow the pilot's three KPIs. Changes show up in the youth app straight away."
                onClick={enterAdmin}
              />
            </div>
          </motion.section>
        </motion.div>
      </main>

      {/* Modules, on a full-width navy band */}
      <section className="mt-20 bg-ink text-white sm:mt-28">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={staggerChildren(0.06)}
          className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
        >
          <motion.div variants={fadeUp} className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-md text-[28px] font-semibold leading-tight tracking-[-0.03em] sm:text-[36px]">
              Five modules, one path from first skill to <span className="text-accent">first job.</span>
            </h2>
            <p className="max-w-xs text-sm text-on-navy">Fixed, published rules decide eligibility. No black-box matching.</p>
          </motion.div>
          <motion.ol
            variants={fadeUp}
            className="mt-10 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5"
          >
            {MODULES.map((m, i) => (
              <li key={m.tab} className="group flex flex-col bg-ink p-5 transition-colors duration-200 hover:bg-navy-raised">
                <div className="flex items-start justify-between">
                  <span className="tabular text-[13px] text-accent">0{i + 1}</span>
                  {m.urdu && <Urdu className="text-lg leading-none text-glacier">{m.urdu}</Urdu>}
                </div>
                <div className="mt-8 text-[15px] font-semibold">{m.name}</div>
                <p className="mt-1 text-[13px] leading-relaxed text-on-navy">{m.description}</p>
              </li>
            ))}
          </motion.ol>
        </motion.div>
        <footer className="mx-auto flex max-w-[1440px] flex-col gap-2 border-t border-white/10 px-5 py-8 text-[13px] text-on-navy sm:flex-row sm:justify-between sm:px-8 lg:px-12">
          <span>GenZip prototype · Built for the DEI initiative</span>
          <span>Wallet and payouts are simulated</span>
        </footer>
      </section>
    </div>
  );
}
