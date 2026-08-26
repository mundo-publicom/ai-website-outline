"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import { AnimatePresence, motion, type Transition } from "motion/react";
import { cn } from "@/lib/utils";

export type RotatingTextRef = {
  next: () => void;
  previous: () => void;
  jumpTo: (index: number) => void;
  reset: () => void;
};

type MotionSpanProps = React.ComponentPropsWithoutRef<typeof motion.span>;

type RotatingTextProps = Omit<
  MotionSpanProps,
  "children" | "transition" | "initial" | "animate" | "exit"
> & {
  texts: string[];
  transition?: Transition;
  // Taken from motion itself rather than named directly — the underlying type
  // names have moved between versions, these follow along.
  initial?: MotionSpanProps["initial"];
  animate?: MotionSpanProps["animate"];
  exit?: MotionSpanProps["exit"];
  animatePresenceMode?: "sync" | "wait";
  animatePresenceInitial?: boolean;
  rotationInterval?: number;
  staggerDuration?: number;
  staggerFrom?: "first" | "last" | "center" | "random" | number;
  loop?: boolean;
  auto?: boolean;
  splitBy?: "characters" | "words" | "lines" | string;
  onNext?: (index: number) => void;
  mainClassName?: string;
  splitLevelClassName?: string;
  elementLevelClassName?: string;
};

function splitIntoCharacters(text: string): string[] {
  // Segmenter keeps emoji and combining marks intact; the split is a fallback.
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    try {
      const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
      return Array.from(segmenter.segment(text), (segment) => segment.segment);
    } catch {
      return text.split("");
    }
  }
  return text.split("");
}

/**
 * Swaps a word in place, animating one character at a time. The full current
 * word is exposed to screen readers while the animated copy is hidden, so the
 * effect stays decorative.
 */
export const RotatingText = forwardRef<RotatingTextRef, RotatingTextProps>(
  function RotatingText(
    {
      texts,
      // A spring reads as a snap on opacity — it sits at 0 and then jumps —
      // so the fade gets its own short tween while movement stays springy.
      transition = {
        type: "spring",
        damping: 25,
        stiffness: 300,
        opacity: { duration: 0.18, ease: "easeOut" },
      },
      initial = { y: "100%", opacity: 0 },
      animate = { y: 0, opacity: 1 },
      exit = {
        y: "-120%",
        opacity: 0,
        transition: { duration: 0.22, ease: "easeIn" },
      },
      animatePresenceMode = "wait",
      animatePresenceInitial = false,
      rotationInterval = 2200,
      staggerDuration = 0.01,
      staggerFrom = "last",
      loop = true,
      auto = true,
      splitBy = "characters",
      onNext,
      mainClassName,
      splitLevelClassName,
      elementLevelClassName,
      ...rest
    },
    ref,
  ) {
    const [currentTextIndex, setCurrentTextIndex] = useState(0);

    const elements = useMemo(() => {
      const currentText = texts[currentTextIndex] ?? "";

      if (splitBy === "characters") {
        const words = currentText.split(/(\s+)/);
        let charCount = 0;
        return words
          .filter((part) => part.length > 0)
          .map((part) => {
            const isSpace = /^\s+$/.test(part);
            const characters = isSpace ? [part] : splitIntoCharacters(part);
            const startIndex = charCount;
            charCount += characters.length;
            return { characters, isSpace, startIndex };
          });
      }

      if (splitBy === "words") {
        return currentText
          .split(/(\s+)/)
          .filter((word) => word.length > 0)
          .map((word, i) => ({
            characters: [word],
            isSpace: /^\s+$/.test(word),
            startIndex: i,
          }));
      }

      const separator = splitBy === "lines" ? "\n" : splitBy;
      return currentText.split(separator).map((part, i) => ({
        characters: [part],
        isSpace: false,
        startIndex: i,
      }));
    }, [texts, currentTextIndex, splitBy]);

    const totalElements = useMemo(
      () => elements.reduce((sum, element) => sum + element.characters.length, 0),
      [elements],
    );

    const getStaggerDelay = useCallback(
      (index: number, total: number): number => {
        if (total <= 1 || !staggerDuration) return 0;
        switch (staggerFrom) {
          case "first":
            return index * staggerDuration;
          case "last":
            return (total - 1 - index) * staggerDuration;
          case "center":
            return Math.abs((total - 1) / 2 - index) * staggerDuration;
          case "random":
            return Math.random() * (total - 1) * staggerDuration;
          default: {
            if (typeof staggerFrom === "number") {
              const from = Math.max(0, Math.min(staggerFrom, total - 1));
              return Math.abs(from - index) * staggerDuration;
            }
            return index * staggerDuration;
          }
        }
      },
      [staggerFrom, staggerDuration],
    );

    const handleIndexChange = useCallback(
      (newIndex: number) => {
        setCurrentTextIndex(newIndex);
        onNext?.(newIndex);
      },
      [onNext],
    );

    const next = useCallback(() => {
      const nextIndex =
        currentTextIndex === texts.length - 1
          ? loop
            ? 0
            : currentTextIndex
          : currentTextIndex + 1;
      if (nextIndex !== currentTextIndex) handleIndexChange(nextIndex);
    }, [currentTextIndex, texts.length, loop, handleIndexChange]);

    const previous = useCallback(() => {
      const previousIndex =
        currentTextIndex === 0
          ? loop
            ? texts.length - 1
            : currentTextIndex
          : currentTextIndex - 1;
      if (previousIndex !== currentTextIndex) handleIndexChange(previousIndex);
    }, [currentTextIndex, texts.length, loop, handleIndexChange]);

    const jumpTo = useCallback(
      (index: number) => {
        const validIndex = Math.max(0, Math.min(index, texts.length - 1));
        if (validIndex !== currentTextIndex) handleIndexChange(validIndex);
      },
      [texts.length, currentTextIndex, handleIndexChange],
    );

    const reset = useCallback(() => {
      if (currentTextIndex !== 0) handleIndexChange(0);
    }, [currentTextIndex, handleIndexChange]);

    useImperativeHandle(ref, () => ({ next, previous, jumpTo, reset }), [
      next,
      previous,
      jumpTo,
      reset,
    ]);

    useEffect(() => {
      if (!auto || texts.length <= 1) return;
      const intervalId = setInterval(next, rotationInterval);
      return () => clearInterval(intervalId);
    }, [next, rotationInterval, auto, texts.length]);

    return (
      <motion.span
        className={cn(
          "relative inline-flex flex-wrap whitespace-pre-wrap align-bottom",
          mainClassName,
        )}
        {...rest}
        layout
      >
        <span className="sr-only">{texts[currentTextIndex]}</span>
        <AnimatePresence mode={animatePresenceMode} initial={animatePresenceInitial}>
          <motion.span
            key={currentTextIndex}
            className={cn(
              "relative inline-flex flex-wrap",
              splitBy === "lines"
                ? "w-full flex-col items-start"
                : "flex-row items-baseline",
            )}
            layout
            aria-hidden
          >
            {elements.map((element, elementIndex) => (
              <span
                key={elementIndex}
                className={cn(
                  "inline-flex",
                  splitBy === "lines" ? "w-full" : "",
                  splitLevelClassName,
                )}
                style={{ whiteSpace: "pre" }}
              >
                {element.characters.map((character, characterIndex) => (
                  <motion.span
                    key={`${character}-${characterIndex}`}
                    initial={initial}
                    animate={animate}
                    exit={exit}
                    transition={{
                      ...transition,
                      delay: getStaggerDelay(
                        element.startIndex + characterIndex,
                        totalElements,
                      ),
                    }}
                    className={cn("inline-block leading-none", elementLevelClassName)}
                  >
                    {character === " " ? "\u00A0" : character}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    );
  },
);
