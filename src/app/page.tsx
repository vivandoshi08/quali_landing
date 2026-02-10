'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle,
  Radar,
  Layers,
  Waypoints,
  ScrollText,
  Gem,
  ScanSearch,
  AlertCircle,
} from 'lucide-react';
import { submitWaitlist } from '@/backend/actions/waitlist';

export default function Home() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setError('');
    setLoading(true);

    const result = await submitWaitlist(email);

    if (result.success) {
      setSubmitted(true);
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-base3">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-base2/60 bg-base3/90 backdrop-blur-md">
        <div className="mx-auto w-full px-8 sm:px-12 lg:px-16">
          <div className="relative flex h-14 items-center justify-between">
            <span className="text-xl font-semibold text-base02 tracking-tight">Quali</span>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <Image src="/logo.png" alt="Quali" width={28} height={28} className="h-7 w-7" />
            </div>
            <a
              href="#waitlist"
              className="rounded-full bg-cyan px-5 py-1.5 text-sm font-medium text-base3 transition-colors hover:bg-primary-hover"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-8 pb-8 sm:pt-10 sm:pb-10">
        <div className="mx-auto max-w-3xl px-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-base02 sm:text-5xl lg:text-6xl leading-[1.1]">
            Auditable Risk Intel Powered by
            <br />
            <span className="text-cyan">Prediction Markets</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-base01 leading-relaxed">
            We transform raw market probabilities into compliance-ready
            intelligence for enterprise risk teams.
          </p>
        </div>
      </section>

      {/* Demo Video */}
      <section id="demo" className="pb-8 sm:pb-5">
        <div className="mx-auto max-w-4xl px-8">
          <div className="overflow-hidden rounded-xl border border-base2/80 shadow-lg">
            <div className="relative aspect-video w-full bg-base02">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube.com/embed/7Vcq-aODf3k"
                title="Quali Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist */}
      <section id="waitlist" className="py-5">
        <div className="mx-auto max-w-lg px-8 text-center">
          <h2 className="text-2xl font-bold text-base02">Get Early Access</h2>
          <p className="mt-2 text-base text-base01">
            We&apos;re onboarding design partners. Join the waitlist.
          </p>

          {submitted ? (
            <div className="mt-6 animate-slide-up rounded-lg border border-cyan/20 bg-cyan/5 p-5">
              <CheckCircle className="mx-auto h-7 w-7 text-cyan" />
              <p className="mt-2 font-semibold text-base02">You&apos;re on the list.</p>
              <p className="mt-1 text-sm text-base01">
                We&apos;ll reach out when we&apos;re ready for you.
              </p>
            </div>
          ) : (
            <form onSubmit={handleWaitlist} className="mt-6">
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  className={`flex-1 rounded-lg border bg-base3 px-4 py-3 text-base text-base02 placeholder-base0 focus:outline-none focus:ring-1 ${
                    error ? 'border-red focus:border-red focus:ring-red' : 'border-base2 focus:border-cyan focus:ring-cyan'
                  }`}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 rounded-lg bg-cyan px-6 py-3 text-base font-medium text-base3 transition-colors hover:bg-primary-hover disabled:opacity-60"
                >
                  {loading ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-base3 border-t-transparent" />
                  ) : (
                    <>
                      Join
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
              {error ? (
                <div className="mt-2.5 flex items-center justify-center gap-1.5 text-sm text-red">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{error}</span>
                </div>
              ) : (
                <p className="mt-2.5 text-xs text-base0">
                  We&apos;ll only reach out when it matters.
                </p>
              )}
            </form>
          )}
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto w-full px-8 sm:px-12 lg:px-16">
        <div className="border-t border-base2/60" />
      </div>

      {/* Problem/Solution */}
      <section className="py-14">
        <div className="mx-auto w-full px-8 sm:px-12 lg:px-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-base02 sm:text-4xl">
              The Gap Between Speed and Trust
            </h2>
            <p className="mt-3 text-lg text-base01">
              Prediction markets are the world&apos;s fastest leading indicator.
              But enterprises can&apos;t act on unverified noise.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-base2/60 p-6">
              <p className="text-sm font-semibold text-base01 uppercase tracking-wide">Traditional Intelligence</p>
              <p className="mt-2 text-base text-base01 leading-relaxed">
                Safe but slow. News wires and consulting reports confirm events{' '}
                <em>after</em> the damage is done.
              </p>
            </div>
            <div className="rounded-lg border border-base2/60 p-6">
              <p className="text-sm font-semibold text-base01 uppercase tracking-wide">Raw Prediction Markets</p>
              <p className="mt-2 text-base text-base01 leading-relaxed">
                Fast but risky. Markets priced in the 2024 Port Strike 7 days early — but a
                VP can&apos;t reroute ships on a betting line.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-cyan/30 bg-cyan/[0.04] p-6">
            <div className="flex items-center gap-2.5">
              <Gem className="h-5 w-5 text-cyan" />
              <p className="font-semibold text-base02">Quali: Auditable Intelligence</p>
            </div>
            <p className="mt-2 text-base text-base01 leading-relaxed">
              We decompose every price move into a transparent, compliance-ready
              composite score. Insider signal, wash trading, or broad consensus — you&apos;ll know.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto w-full px-8 sm:px-12 lg:px-16">
        <div className="border-t border-base2/60" />
      </div>

      {/* Core Capabilities */}
      <section className="py-14">
        <div className="mx-auto w-full px-8 sm:px-12 lg:px-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-base02 sm:text-4xl">The Reasoning Engine</h2>
            <p className="mt-3 text-lg text-base01">
              Three core analytics that turn raw odds into actionable intelligence.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <div className="group rounded-lg border border-base2/60 p-6 transition-all hover:border-cyan/40 hover:shadow-md">
              <Radar className="h-7 w-7 text-cyan" />
              <h3 className="mt-3 text-lg font-semibold text-base02">
                Concentration & Flow
              </h3>
              <p className="mt-2 text-base text-base01 leading-relaxed">
                Is a move driven by broad consensus or a few massive wallets?
              </p>
              <p className="mt-3 text-sm font-medium text-cyan">
                &quot;Real signal or concentrated flow?&quot;
              </p>
            </div>

            <div className="group rounded-lg border border-base2/60 p-6 transition-all hover:border-cyan/40 hover:shadow-md">
              <Layers className="h-7 w-7 text-cyan" />
              <h3 className="mt-3 text-lg font-semibold text-base02">Liquidity Quality</h3>
              <p className="mt-2 text-base text-base01 leading-relaxed">
                Filters wash trading and noise to isolate institutional-grade volume.
              </p>
              <p className="mt-3 text-sm font-medium text-cyan">
                &quot;Remove the manipulation.&quot;
              </p>
            </div>

            <div className="group rounded-lg border border-base2/60 p-6 transition-all hover:border-cyan/40 hover:shadow-md">
              <Waypoints className="h-7 w-7 text-cyan" />
              <h3 className="mt-3 text-lg font-semibold text-base02">Co-Movement Drivers</h3>
              <p className="mt-2 text-base text-base01 leading-relaxed">
                Time-stamps market moves against news wires to determine causality.
              </p>
              <p className="mt-3 text-sm font-medium text-cyan">
                &quot;Lead indicator or reactionary?&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto w-full px-8 sm:px-12 lg:px-16">
        <div className="border-t border-base2/60" />
      </div>

      {/* Compliance Output */}
      <section className="py-14">
        <div className="mx-auto max-w-4xl px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-base02 sm:text-4xl">Compliance-Ready Output</h2>
            <p className="mt-3 text-lg text-base01">
              An auditable and cryptographically-secure intelligence memo.
            </p>
          </div>

          <div className="mt-8 rounded-lg border border-base2/60 bg-base2/20 p-6 sm:p-8 font-mono">
            <div className="flex items-center gap-2 text-cyan">
              <ScrollText className="h-5 w-5" />
              <span className="font-semibold text-sm uppercase tracking-wider">Intelligence Memo</span>
            </div>
            <div className="mt-5 space-y-3 text-base01 text-sm leading-relaxed">
              <p>
                <span className="text-base02 font-medium">Alert:</span> Suez Canal Risk Score elevated
                to <span className="font-semibold text-cyan">8.2/10</span>
              </p>
              <p>
                <span className="text-base02 font-medium">Drivers:</span> Non-public Lead Indicator flow
                (pre-news) with high Concentration in local trading hours.
              </p>
              <p>
                <span className="text-base02 font-medium">Signal:</span> Uncorrelated with recent social
                media sentiment spikes.
              </p>
              <p>
                <span className="text-base02 font-medium">Confidence:</span>{' '}
                <span className="font-semibold text-cyan">HIGH</span> — Pattern matches 2024
                Port Strike signature.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12">
        <div className="mx-auto w-full px-8 sm:px-12 lg:px-16">
          <div className="rounded-xl bg-cyan p-8 text-center sm:p-12">
            <ScanSearch className="mx-auto h-9 w-9 text-base3 mb-4" />
            <h2 className="text-3xl font-bold text-base3 sm:text-4xl">
              See the truth behind the markets.
            </h2>
            <p className="mt-3 text-base3/80 text-lg">
              Join our pilot program and get early access.
            </p>
            <a
              href="#waitlist"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-base3 px-6 py-2.5 text-base font-semibold text-cyan transition-colors hover:bg-base2"
            >
              Join Waitlist
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-base2/60 py-6">
        <div className="mx-auto w-full px-8 sm:px-12 lg:px-16">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <Image src="/logo.png" alt="Quali" width={22} height={22} className="h-[22px] w-[22px]" />
              <span className="text-sm font-semibold text-base02">Quali</span>
            </div>
            <a
              href="mailto:vivandoshi24@gmail.com"
              className="text-sm text-cyan hover:underline"
            >
              Contact Us
            </a>
            <p className="text-xs text-base0">San Jose, CA</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
