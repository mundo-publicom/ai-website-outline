"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import type {
  AddonId,
  BusinessGoalId,
  ContactDetails,
  ExtractedSignal,
  InfoSource,
  MerchantProfile,
  UploadedFile,
} from "@/lib/types";

const STORAGE_KEY = "SiteReady.onboarding.v1";

export const EMPTY_PROFILE: MerchantProfile = {
  businessName: "",
  businessType: "",
  description: "",
  location: "",
  source: null,
  websiteUrl: "",
  files: [],
  extracted: [],
  goals: [],
  addons: ["website"],
  contact: { fullName: "", email: "", phone: "" },
  submittedAt: null,
};

export const SAMPLE_PROFILE: MerchantProfile = {
  businessName: "Fresh Cuts Barber Shop",
  businessType: "barber",
  description:
    "Neighborhood barber shop offering haircuts, beard trims, fades, and grooming services.",
  location: "Miami, Florida",
  source: null,
  websiteUrl: "",
  files: [],
  extracted: [],
  goals: [],
  addons: ["website"],
  contact: { fullName: "", email: "", phone: "" },
  submittedAt: null,
};

type Snapshot = {
  profile: MerchantProfile;
  /** False during server render and the hydration pass only. */
  hydrated: boolean;
};

const SERVER_SNAPSHOT: Snapshot = { profile: EMPTY_PROFILE, hydrated: false };

/**
 * The merchant's answers live in a small module-level store backed by
 * localStorage. Using an external store (rather than state + an effect) means
 * the persisted answers are available on the very first client render, so
 * going back through the wizard never flashes empty fields.
 */
const store = (() => {
  let snapshot = SERVER_SNAPSHOT;
  const listeners = new Set<() => void>();

  function read(): MerchantProfile {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return EMPTY_PROFILE;
      const parsed = JSON.parse(raw) as Partial<MerchantProfile>;
      // Merge over EMPTY_PROFILE so an older persisted shape can't break the
      // app. `contact` is nested, so it needs a merge of its own.
      return {
        ...EMPTY_PROFILE,
        ...parsed,
        contact: { ...EMPTY_PROFILE.contact, ...parsed.contact },
      };
    } catch {
      return EMPTY_PROFILE;
    }
  }

  function persist(profile: MerchantProfile) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Storage can be unavailable (private mode, quota). The flow still works
      // in memory, so a failed write is not worth interrupting the merchant.
    }
  }

  function emit() {
    for (const listener of listeners) listener();
  }

  return {
    subscribe(listener: () => void) {
      // Hydrate on first subscription — inside subscribe, not in a render or
      // an effect body, so React never sees a synchronous cascading update.
      if (!snapshot.hydrated) {
        snapshot = { profile: read(), hydrated: true };
      }
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot(): Snapshot {
      return snapshot;
    },
    getServerSnapshot(): Snapshot {
      return SERVER_SNAPSHOT;
    },
    set(updater: (previous: MerchantProfile) => MerchantProfile) {
      const profile = updater(snapshot.profile);
      if (profile === snapshot.profile) return;
      snapshot = { profile, hydrated: true };
      persist(profile);
      emit();
    },
  };
})();

type OnboardingContextValue = Snapshot & {
  update: (patch: Partial<MerchantProfile>) => void;
  toggleGoal: (goal: BusinessGoalId) => void;
  toggleAddon: (addon: AddonId) => void;
  setSource: (source: InfoSource) => void;
  addFiles: (files: UploadedFile[]) => void;
  removeFile: (id: string) => void;
  setExtracted: (signals: ExtractedSignal[]) => void;
  setContact: (patch: Partial<ContactDetails>) => void;
  submit: () => void;
  reset: () => void;
  loadSample: () => void;
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const { profile, hydrated } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );

  const update = useCallback((patch: Partial<MerchantProfile>) => {
    store.set((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleGoal = useCallback((goal: BusinessGoalId) => {
    store.set((prev) => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter((g) => g !== goal)
        : [...prev.goals, goal],
    }));
  }, []);

  const toggleAddon = useCallback((addon: AddonId) => {
    store.set((prev) => ({
      ...prev,
      addons: prev.addons.includes(addon)
        ? prev.addons.filter((a) => a !== addon)
        : [...prev.addons, addon],
    }));
  }, []);

  const setSource = useCallback((source: InfoSource) => {
    store.set((prev) => ({
      ...prev,
      source,
      // Switching source discards signals gathered by the previous one.
      extracted: prev.source === source ? prev.extracted : [],
    }));
  }, []);

  const addFiles = useCallback((files: UploadedFile[]) => {
    store.set((prev) => ({ ...prev, files: [...prev.files, ...files] }));
  }, []);

  const removeFile = useCallback((id: string) => {
    store.set((prev) => ({ ...prev, files: prev.files.filter((f) => f.id !== id) }));
  }, []);

  const setExtracted = useCallback((extracted: ExtractedSignal[]) => {
    store.set((prev) => ({ ...prev, extracted }));
  }, []);

  const setContact = useCallback((patch: Partial<ContactDetails>) => {
    store.set((prev) => ({ ...prev, contact: { ...prev.contact, ...patch } }));
  }, []);

  /** Stamps the hand-off. The confirmation screen keys off this. */
  const submit = useCallback(() => {
    store.set((prev) => ({ ...prev, submittedAt: new Date().toISOString() }));
  }, []);

  const reset = useCallback(() => store.set(() => EMPTY_PROFILE), []);
  const loadSample = useCallback(() => store.set(() => SAMPLE_PROFILE), []);

  const value = useMemo<OnboardingContextValue>(
    () => ({
      profile,
      hydrated,
      update,
      toggleGoal,
      toggleAddon,
      setSource,
      addFiles,
      removeFile,
      setExtracted,
      setContact,
      submit,
      reset,
      loadSample,
    }),
    [
      profile,
      hydrated,
      update,
      toggleGoal,
      toggleAddon,
      setSource,
      addFiles,
      removeFile,
      setExtracted,
      setContact,
      submit,
      reset,
      loadSample,
    ],
  );

  return (
    <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error("useOnboarding must be used inside <OnboardingProvider>");
  }
  return ctx;
}
