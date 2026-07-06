import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/")({
  component: Home,
});

const features = [
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
    title: "Calendar Intelligence",
    description:
      "Never double-book or miss an appointment again. Steward knows your schedule, suggests optimal meeting times, and prepares you with context before every event.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    ),
    title: "Bill & Subscription Audit",
    description:
      "Steward tracks every bill and subscription, alerts you before payment dates, and flags services you're paying for but not using. Your money, optimized.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
      </svg>
    ),
    title: "Meal Planning & Groceries",
    description:
      "Plan your week's meals in minutes. Steward generates a grocery list, accounts for what you already have, and sends it to your preferred delivery service.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Proactive Reminders",
    description:
      "Steward reminds you of what you'd forget — before you forget it. Birthday coming up? Early meeting tomorrow? Bill due? It surfaces the right information at the right time.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    title: "Travel & Itineraries",
    description:
      "Forward your confirmation emails and Steward builds a complete itinerary — flights, hotels, restaurant reservations, and local weather, all in one place.",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
      </svg>
    ),
    title: "Document Memory",
    description:
      "Steward knows where your files live and what's in them. Ask for any document and it's retrieved instantly — contracts, tax returns, medical records, or that recipe from last summer.",
  },
];

const steps = [
  {
    step: "01",
    title: "Connect your accounts",
    description: "Link your calendar, email, and bills in under two minutes. Steward reads nothing without your permission.",
  },
  {
    step: "02",
    title: "Set your preferences",
    description: "Tell Steward how proactive you want it — subtle nudges or full life management. You're always in control.",
  },
  {
    step: "03",
    title: "Breathe easier",
    description: "Steward takes over the mental load. Reminders appear before you need them, tasks are handled before you think of them.",
  },
];

function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-steward-gold/10 bg-steward-cream/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-steward-navy to-steward-gold text-sm font-bold text-white shadow-lg">
              S
            </div>
            <span className="text-lg font-semibold tracking-tight text-steward-navy">
              Steward
            </span>
          </a>
          <div className="flex items-center gap-6">
            <a
              href="#features"
              className="hidden text-sm font-medium text-steward-slate transition-colors hover:text-steward-navy sm:block"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="hidden text-sm font-medium text-steward-slate transition-colors hover:text-steward-navy sm:block"
            >
              How it works
            </a>
            <a
              href="#waitlist"
              className="rounded-full bg-steward-navy px-5 py-2 text-sm font-semibold text-white shadow-md transition-all hover:bg-steward-charcoal hover:shadow-lg active:scale-95"
            >
              Get early access
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-dvh overflow-hidden pt-24">
        {/* Background decorations */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-steward-gold/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-steward-navy/5 blur-3xl" />
          <div className="absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-steward-gold/5 blur-3xl" />
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 pt-20 pb-24 text-center sm:px-8 sm:pt-28 lg:flex-row lg:text-left">
          <div className="flex-1">
            {/* Badge */}
            <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-steward-gold/30 bg-steward-gold/10 px-4 py-1.5 text-sm font-medium text-steward-gold">
              <span className="h-2 w-2 rounded-full bg-steward-gold" />
              AI-powered personal assistant
            </div>

            {/* Headline */}
            <h1 className="animate-fade-up delay-100 text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl">
              The personal assistant that{" "}
              <span className="gradient-text">actually runs your life.</span>
            </h1>

            <p className="animate-fade-up delay-200 mx-auto mt-6 max-w-xl text-lg leading-relaxed text-steward-slate lg:mx-0">
              Not another app to check. Steward connects to your calendar, bills,
              contacts, and documents — and proactively takes care of the little
              things so you can focus on what matters.
            </p>

            {/* CTA Row */}
            <div className="animate-fade-up delay-300 mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <a
                href="#waitlist"
                className="group inline-flex items-center gap-2 rounded-full bg-steward-navy px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-steward-charcoal hover:shadow-xl active:scale-[0.97]"
              >
                Join the waitlist
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.5}
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-full border border-steward-slate/20 bg-white/60 px-8 py-3.5 text-base font-medium text-steward-navy backdrop-blur-sm transition-all hover:bg-white hover:shadow-md"
              >
                See how it works
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </a>
            </div>

            {/* Social proof */}
            <div className="animate-fade-up delay-400 mt-12 flex items-center gap-3 text-sm text-steward-slate">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-steward-cream bg-gradient-to-br from-steward-gold/40 to-steward-navy/40"
                  />
                ))}
              </div>
              <span>
                <strong className="text-steward-navy">Early access</strong> — be
                among the first to experience Steward
              </span>
            </div>
          </div>

          {/* Hero visual */}
          <div className="animate-fade-up delay-200 mt-16 flex-1 lg:mt-0">
            <div className="animate-float relative mx-auto w-full max-w-sm">
              <div className="glass-card rounded-3xl p-8">
                {/* Mock UI */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
                      <span className="text-xs font-semibold text-steward-navy/60 uppercase tracking-wider">
                        Today
                      </span>
                    </div>
                    <span className="text-xs text-steward-slate">Feb 27</span>
                  </div>
                  <div className="rounded-2xl bg-gradient-to-r from-steward-navy to-steward-charcoal p-5 text-white shadow-lg">
                    <p className="text-sm font-medium opacity-80">PROACTIVE ALERT</p>
                    <p className="mt-1.5 text-base font-semibold leading-snug">
                      Mom's birthday is on Saturday. I found a florist near her with same-day delivery. Shall I order?
                    </p>
                    <div className="mt-3 flex gap-2">
                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium">Yes, order</span>
                      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium">Remind me later</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-steward-gold/20 bg-steward-gold/5 p-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-steward-gold/20">
                      <svg className="h-4 w-4 text-steward-gold" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-steward-slate">Upcoming bill</p>
                      <p className="text-sm font-semibold text-steward-navy">Electric due in 3 days — $124.50</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-steward-gold/10 p-3">
                    <div>
                      <p className="text-xs font-medium text-steward-slate">This week's meals</p>
                      <p className="text-sm font-semibold text-steward-navy">Grocery list ready</p>
                    </div>
                    <span className="rounded-full bg-steward-gold/20 px-3 py-1 text-xs font-semibold text-steward-gold">
                      6 items
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-0 h-72 w-72 -translate-y-1/2 rounded-full bg-steward-gold/5 blur-3xl" />
          <div className="absolute top-1/3 right-0 h-72 w-72 rounded-full bg-steward-navy/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-steward-gold/30 bg-steward-gold/10 px-4 py-1.5 text-sm font-medium text-steward-gold">
              Everything you need
            </span>
            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-steward-navy sm:text-5xl">
              One agent replaces a dozen apps
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-steward-slate">
              Calendar, bills, groceries, travel, documents — Steward weaves them
              all together into a single, intelligent experience.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-steward-gold/10 bg-white/60 p-7 shadow-sm backdrop-blur-sm transition-all hover:border-steward-gold/30 hover:bg-white hover:shadow-xl hover:-translate-y-1"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-steward-gold/20 to-steward-navy/10 text-steward-navy transition-colors group-hover:from-steward-gold/30 group-hover:to-steward-navy/20">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-steward-navy">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steward-slate">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative bg-steward-navy py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 h-96 w-96 translate-x-1/2 -translate-y-1/2 rounded-full bg-steward-gold/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-96 w-96 -translate-x-1/3 translate-y-1/3 rounded-full bg-white/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-steward-gold/30 bg-steward-gold/10 px-4 py-1.5 text-sm font-medium text-steward-gold">
              How it works
            </span>
            <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Three minutes to peace of mind
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/60">
              Getting started is simple. Steward does the heavy lifting from day one.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.step} className="relative text-center">
                {/* Connector line */}
                <div className="absolute top-8 left-[60%] hidden h-[2px] w-[80%] bg-gradient-to-r from-steward-gold/40 to-transparent md:block" />
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-steward-gold to-steward-gold-light text-xl font-bold text-steward-navy shadow-lg">
                  {step.step}
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist Section */}
      <section id="waitlist" className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-steward-gold/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-xl px-6 text-center sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-steward-gold/30 bg-steward-gold/10 px-4 py-1.5 text-sm font-medium text-steward-gold">
            Early access
          </span>
          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-steward-navy sm:text-5xl">
            Ready to run your life?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-steward-slate">
            Steward is launching soon. Join the waitlist and be first in line.
            Early adopters get a lifetime discount.
          </p>

          <div className="mx-auto mt-10 max-w-md">
            {submitted ? (
              <div className="animate-fade-in rounded-2xl border border-green-200 bg-green-50 p-6">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                  <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="mt-4 text-lg font-bold text-green-800">You're on the list!</h3>
                <p className="mt-1 text-sm text-green-600">
                  We'll let you know as soon as Steward is ready. Welcome aboard.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="email" className="sr-only">Email address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="flex-1 rounded-xl border border-steward-gold/20 bg-white px-5 py-3.5 text-sm text-steward-navy placeholder:text-steward-slate/50 focus:border-steward-gold focus:outline-none focus:ring-2 focus:ring-steward-gold/20"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-steward-navy px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-steward-charcoal hover:shadow-lg active:scale-95"
                >
                  Join waitlist
                </button>
              </form>
            )}
          </div>

          <p className="mt-6 text-xs text-steward-slate/60">
            No spam, ever. We'll only email you about Steward launches and updates.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-steward-gold/10 bg-steward-navy py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-steward-gold to-steward-gold-light text-xs font-bold text-steward-navy">
                S
              </div>
              <span className="text-base font-semibold text-white">Steward</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-white/40">
              <span>© {new Date().getFullYear()} Steward. All rights reserved.</span>
              <a
                href="https://cto.new"
                className="transition-colors hover:text-white/60"
              >
                Built with cto.new
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}