"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  FileText,
  ImageIcon,
  Loader2,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StepFrame } from "@/components/onboarding/step-frame";
import { EASE_OUT } from "@/components/common/motion";
import { useOnboarding } from "@/lib/onboarding-store";
import { stepLabel } from "@/lib/wizard";
import {
  ACCEPTED_FILE_TYPES,
  MAX_FILE_SIZE,
  analyzeDocuments,
  formatFileSize,
} from "@/lib/ingest";
import type { UploadedFile } from "@/lib/types";
import { cn } from "@/lib/utils";

const EXAMPLES = [
  "Price list",
  "Menu",
  "Service list",
  "Brochure",
  "Business plan",
  "Photos",
  "Flyers",
];

type Status = "idle" | "reading" | "done";

export function UploadStep({
  onNext,
  onBack,
}: {
  onNext: () => void;
  onBack: () => void;
}) {
  const { profile, addFiles, removeFile, setExtracted } = useOnboarding();
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<Status>(
    profile.extracted.length > 0 ? "done" : "idle",
  );
  const [rejected, setRejected] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  function accept(fileList: FileList | null) {
    if (!fileList?.length) return;
    const tooBig: string[] = [];
    const accepted: UploadedFile[] = [];

    for (const file of Array.from(fileList)) {
      if (file.size > MAX_FILE_SIZE) {
        tooBig.push(file.name);
        continue;
      }
      accepted.push({
        // Phase 1 keeps metadata only — no file ever leaves the browser.
        id: `${file.name}-${file.size}-${file.lastModified}`,
        name: file.name,
        size: file.size,
        type: file.type || "application/octet-stream",
      });
    }

    setRejected(tooBig);
    if (accepted.length) {
      addFiles(accepted);
      setStatus("idle");
      setExtracted([]);
    }
  }

  async function read() {
    setStatus("reading");
    const signals = await analyzeDocuments(profile.files);
    setExtracted(signals);
    setStatus("done");
  }

  const hasFiles = profile.files.length > 0;

  return (
    <StepFrame
      eyebrow={stepLabel("source-detail")}
      title="Upload whatever you already have"
      helper="A menu, a price list, a brochure, photos of your work — anything. We'll read it for you."
      onBack={onBack}
      onNext={onNext}
      nextLabel={status === "done" ? "Continue" : hasFiles ? "Continue" : "Skip for now"}
      nextDisabled={status === "reading"}
      footnote="Your files stay in your browser during this preview — nothing is uploaded yet."
    >
      <div className="max-w-2xl space-y-5">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            accept(e.dataTransfer.files);
          }}
          className={cn(
            "rounded-2xl border-2 border-dashed p-8 text-center transition-colors duration-200 sm:p-12",
            dragging ? "border-primary bg-accent/50" : "border-border bg-card",
          )}
        >
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-border bg-muted text-muted-foreground">
            <Upload className="size-5" />
          </span>
          <p className="mt-4 font-heading text-base font-semibold">
            Drag your files here
          </p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            or choose them from your device
          </p>
          <Button
            size="xl"
            variant="secondary"
            className="mt-5"
            onClick={() => inputRef.current?.click()}
          >
            Choose files
          </Button>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept={ACCEPTED_FILE_TYPES}
            className="sr-only"
            onChange={(e) => {
              accept(e.target.files);
              e.target.value = "";
            }}
          />
          <div className="mt-6 flex flex-wrap justify-center gap-1.5">
            {EXAMPLES.map((example) => (
              <span
                key={example}
                className="rounded-lg border border-border/70 px-2 py-1 text-xs text-muted-foreground"
              >
                {example}
              </span>
            ))}
          </div>
        </div>

        {rejected.length > 0 ? (
          <p className="text-sm text-destructive">
            {rejected.join(", ")} {rejected.length === 1 ? "is" : "are"} larger than
            20 MB and couldn&rsquo;t be added.
          </p>
        ) : null}

        <AnimatePresence initial={false}>
          {hasFiles ? (
            <motion.ul
              key="files"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="space-y-2 overflow-hidden"
            >
              {profile.files.map((file) => (
                <motion.li
                  key={file.id}
                  layout
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                    {file.type.startsWith("image/") ? (
                      <ImageIcon className="size-4" />
                    ) : (
                      <FileText className="size-4" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">
                      {file.name}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {formatFileSize(file.size)}
                    </span>
                  </span>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => {
                      removeFile(file.id);
                      setStatus("idle");
                      setExtracted([]);
                    }}
                  >
                    <X />
                  </Button>
                </motion.li>
              ))}
            </motion.ul>
          ) : null}
        </AnimatePresence>

        {hasFiles && status !== "done" ? (
          <Button
            size="xl"
            variant="secondary"
            onClick={() => void read()}
            disabled={status === "reading"}
            className="w-full sm:w-auto"
          >
            {status === "reading" ? (
              <Loader2 data-icon="inline-start" className="animate-spin" />
            ) : (
              <Sparkles data-icon="inline-start" />
            )}
            {status === "reading" ? "Reading your files…" : "Read my files"}
          </Button>
        ) : null}

        <AnimatePresence>
          {status === "done" && profile.extracted.length > 0 ? (
            <motion.div
              key="extracted"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              className="rounded-2xl border border-primary/40 bg-accent/40 p-5"
            >
              <p className="flex items-center gap-2 font-heading text-sm font-semibold">
                <CheckCircle2 className="size-4.5 text-primary" />
                Here&rsquo;s what we picked up
              </p>
              <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {profile.extracted.map((signal, index) => (
                  <motion.div
                    key={signal.label}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, delay: index * 0.05, ease: EASE_OUT }}
                  >
                    <dt className="text-xs text-muted-foreground">{signal.label}</dt>
                    <dd className="text-sm font-medium">{signal.value}</dd>
                  </motion.div>
                ))}
              </dl>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </StepFrame>
  );
}
