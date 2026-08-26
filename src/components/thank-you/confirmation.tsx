"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Mail, PhoneCall, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { DotField } from "@/components/landing/dot-field";
import { EASE_OUT } from "@/components/common/motion";
import { formatUsPhone } from "@/lib/phone";
import type { MerchantProfile } from "@/lib/types";

/** Steps are revealed in the order they'll actually happen. */
const STEP = 0.09;

export function Confirmation({ profile }: { profile: MerchantProfile }) {
  const { fullName, email, phone } = profile.contact;
  const firstName = fullName.trim().split(/\s+/)[0];
  // Stored as E.164; read back the way the merchant typed it.
  const displayPhone = formatUsPhone(phone);
  const businessName = profile.businessName.trim();

  const next = [
    {
      icon: UserRound,
      title: "Someone reads it properly",
      body: `A person on our team goes through everything you told us${
        businessName ? ` about ${businessName}` : ""
      } — not a form letter.`,
    },
    {
      icon: Mail,
      title: "We email you what we'd do",
      body: `Everything in writing, to ${email}, so you can take your time with it.`,
    },
    {
      icon: PhoneCall,
      title: "We call if it's easier",
      body: `Anything quicker to say than to type, we'll ring ${displayPhone}. Usually within one business day.`,
    },
  ];

  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-hidden">
      <DotField className="opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_25%,transparent_10%,var(--background)_72%)]"
      />

      <header className="relative mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-5 sm:px-8">
        <Logo />
        <ThemeToggle />
      </header>

      <main className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 pt-6 pb-20 sm:px-8 sm:pt-10">
        <div className="text-center">
          <SuccessMark />

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: STEP * 6, ease: EASE_OUT }}
            className="mt-8 text-xs font-medium tracking-wide text-primary uppercase"
          >
            Message received
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: STEP * 7, ease: EASE_OUT }}
            className="mt-3 text-balance font-heading text-[2rem] leading-tight font-semibold sm:text-5xl"
          >
            Thank you{firstName ? `, ${firstName}` : ""}.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: STEP * 8, ease: EASE_OUT }}
            className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            We have everything we need{businessName ? ` about ${businessName}` : ""},
            and it&rsquo;s already with our team. We&rsquo;ll take it from here.
          </motion.p>
        </div>

        <motion.ol
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: STEP * 9 } },
          }}
          className="mx-auto mt-12 grid w-full max-w-2xl gap-3 sm:mt-14"
        >
          {next.map((item, index) => (
            <motion.li
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card/80 p-5 backdrop-blur-sm"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="flex items-baseline gap-2">
                  <span className="font-mono text-xs text-muted-foreground">
                    0{index + 1}
                  </span>
                  <span className="font-heading text-base font-semibold">
                    {item.title}
                  </span>
                </span>
                <span className="mt-1 block text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </span>
              </span>
            </motion.li>
          ))}
        </motion.ol>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: STEP * 12, ease: EASE_OUT }}
          className="mx-auto mt-10 flex w-full max-w-2xl flex-col items-center gap-4"
        >
          <p className="text-center text-sm text-muted-foreground">
            Nothing else is needed from you right now. If something changes, reply
            to our email and we&rsquo;ll pick it up from there.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button size="xl" asChild>
              <Link href="/">
                Back to home
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button variant="ghost" size="xl" asChild className="text-muted-foreground">
              <Link href="/onboarding">Change my details</Link>
            </Button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

/**
 * A ring that draws itself, then a tick, then one soft pulse outwards — the
 * whole thing settles in well under a second so it reads as confirmation
 * rather than as a celebration animation.
 */
function SuccessMark() {
  return (
    <div className="relative mx-auto flex size-20 items-center justify-center">
      <motion.span
        aria-hidden
        initial={{ scale: 0.6, opacity: 0.5 }}
        animate={{ scale: 1.7, opacity: 0 }}
        transition={{ duration: 1.1, delay: STEP * 5, ease: EASE_OUT }}
        className="absolute inset-0 rounded-full bg-primary/25"
      />
      <motion.span
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="absolute inset-0 rounded-full bg-primary/10"
      />
      <motion.svg
        viewBox="0 0 52 52"
        fill="none"
        className="relative size-20 text-primary"
        aria-hidden
      >
        <motion.circle
          cx="26"
          cy="26"
          r="22"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.35 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
          style={{ rotate: -90, transformOrigin: "center" }}
        />
        <motion.path
          d="M16 26.5 L23 33.5 L36.5 20"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.35, delay: 0.55, ease: EASE_OUT }}
        />
      </motion.svg>
      <span className="sr-only">Your details have been received</span>
    </div>
  );
}
