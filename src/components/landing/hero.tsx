"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RotatingText } from "@/components/ui/rotating-text";
import { ShinyText } from "@/components/ui/shiny-text";
import {
  HeroSlideshow,
  SlideshowIndicators,
  SLIDE_MS,
  useHeroSlideshow,
  type HeroSlide,
} from "@/components/landing/hero-slideshow";
import { EASE_OUT } from "@/components/common/motion";

/**
 * Four ordinary local businesses — the people this is for. Clips are Mixkit
 * free stock (no attribution required), re-encoded silent and short; see
 * public/hero.
 */
const SLIDES: HeroSlide[] = [
  { src: "/hero/florist.mp4", poster: "/hero/florist.webp", label: "a florist" },
  { src: "/hero/cafe.mp4", poster: "/hero/cafe.webp", label: "a café" },
  { src: "/hero/shop.mp4", poster: "/hero/shop.webp", label: "a shop" },
  { src: "/hero/kitchen.mp4", poster: "/hero/kitchen.webp", label: "a restaurant" },
];

const REASSURANCE = [
  "No technical questions",
  "No credit card",
  "About 2 minutes",
];

/** Each one has to read naturally after "Build your business". */
const ROTATING_WORDS = ["website", "storefront", "brand", "presence"];

/**
 * Facts about the flow itself, not invented traction numbers — everything here
 * is checkable against src/lib/wizard.ts and the onboarding screens.
 */
const FACTS = [
  { value: "5", label: "Plain questions to answer" },
  { value: "2 min", label: "About what it takes" },
  { value: "0", label: "Technical knowledge needed" },
  { value: "1:1", label: "A real person reviews it" },
];

const DELAY = 0.12;

export function Hero() {
  const { index, previous, goTo, playing, reduced } = useHeroSlideshow(SLIDES.length);

  return (
    <section
      className="relative isolate flex min-h-[max(640px,min(100svh,880px))] flex-col items-center overflow-hidden px-5 pt-28 pb-10 text-center text-white sm:px-8 sm:pt-40 sm:pb-14"
      style={{ "--hero-slide-ms": `${SLIDE_MS}ms` } as React.CSSProperties}
    >
      <HeroSlideshow
        slides={SLIDES}
        index={index}
        previous={previous}
        reduced={reduced}
        className="-z-10"
      />

      <div className="my-auto flex w-full max-w-2xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
        >
          <ShinyText className="items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/85 backdrop-blur-sm">
            <Clock3 className="size-3.5" />
            Tell us about your business in about two minutes
          </ShinyText>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: DELAY, ease: EASE_OUT }}
          className="mt-6 text-balance font-heading text-[2.75rem] leading-[1.05] font-semibold sm:text-[3.625rem]"
        >
          Build your business
          <br />
          <span className="inline-flex h-[1.1em] overflow-hidden align-bottom">
            <RotatingText
              texts={ROTATING_WORDS}
              mainClassName="text-[oklch(0.88_0.11_165)]"
              staggerFrom="last"
              staggerDuration={0.012}
              initial={{ y: "-100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              // The outgoing word leaves on a quick tween rather than the
              // spring: in "wait" mode its tail is dead time on screen.
              exit={{
                y: "110%",
                opacity: 0,
                transition: { duration: 0.22, ease: "easeIn" },
              }}
              transition={{
                type: "spring",
                damping: 18,
                stiffness: 250,
                opacity: { duration: 0.18, ease: "easeOut" },
              }}
              rotationInterval={2400}
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: DELAY * 2, ease: EASE_OUT }}
          className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-white/80 sm:text-xl"
        >
          Answer a few plain questions about what you do, leave us your details,
          and we&rsquo;ll come back to you with the way forward.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: DELAY * 3, ease: EASE_OUT }}
          className="mt-9 flex w-full flex-col items-center gap-4"
        >
          <Button
            size="2xl"
            asChild
            className="w-full bg-white text-[#0d121c] hover:bg-white/90 focus-visible:ring-white/50 sm:w-auto"
          >
            <Link href="/onboarding">
              Get Started
              <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-sm text-white/70">
            {REASSURANCE.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <span aria-hidden className="size-1 rounded-full bg-white/50" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Pushes the rail and the facts to the bottom edge, as on a tall hero. */}
      <div className="mt-auto w-full pt-10 sm:pt-14">
        <SlideshowIndicators
          slides={SLIDES}
          index={index}
          onSelect={goTo}
          playing={playing}
          className="justify-center"
        />

        <motion.dl
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: DELAY * 4, ease: EASE_OUT }}
          className="mx-auto mt-5 grid w-full max-w-5xl grid-cols-2 gap-x-6 gap-y-5 border-t border-white/25 pt-6 sm:grid-cols-4 sm:gap-x-10 sm:gap-y-7 sm:pt-7"
        >
          {FACTS.map((fact) => (
            <div key={fact.label}>
              <dt className="sr-only">{fact.label}</dt>
              <dd>
                <span className="block font-heading text-2xl font-semibold sm:text-[2rem]">
                  {fact.value}
                </span>
                <span aria-hidden className="mt-1 block text-[0.8125rem] text-white/70 sm:mt-1.5 sm:text-sm">
                  {fact.label}
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
