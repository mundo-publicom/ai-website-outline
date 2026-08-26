"use client";

import { useState } from "react";
import { Lock, Mail, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import { Field } from "@/components/onboarding/field";
import { StepFrame } from "@/components/onboarding/step-frame";
import { useOnboarding } from "@/lib/onboarding-store";
import {
  isContactStepValid,
  isValidEmail,
  isValidFullName,
  isValidPhone,
  stepLabel,
} from "@/lib/wizard";

/**
 * The hand-off. Everything before this describes the business; this is the
 * only screen that asks for something about the person, so it stays short and
 * says plainly what the details are for.
 */
export function ContactStep({
  onSubmit,
  onBack,
}: {
  onSubmit: () => void;
  onBack: () => void;
}) {
  const { profile, setContact } = useOnboarding();
  const { fullName, email, phone } = profile.contact;
  const [touched, setTouched] = useState(false);

  const valid = isContactStepValid(profile);
  const showError = (ok: boolean) => touched && !ok;

  return (
    <StepFrame
      eyebrow={stepLabel("contact")}
      title="Last one — how can we reach you?"
      helper="We'll go through everything you've told us and get back to you personally."
      onBack={onBack}
      onNext={() => {
        setTouched(true);
        if (valid) onSubmit();
      }}
      nextLabel="Send my details"
      nextDisabled={touched && !valid}
      footnote={
        <span className="flex items-center gap-1.5">
          <Lock className="size-3.5 shrink-0" />
          Used only to contact you about your website. No newsletters, never sold
          on.
        </span>
      }
    >
      <div className="space-y-8">
        <Field
          label="Full name"
          hint="Who we should ask for"
          htmlFor="fullName"
          error={showError(isValidFullName(fullName)) ? "Add your name" : undefined}
        >
          <InputWithIcon
            icon={<User className="size-4.5" />}
            id="fullName"
            value={fullName}
            onChange={(value) => setContact({ fullName: value })}
            placeholder="Maria Rodriguez"
            autoComplete="name"
            invalid={showError(isValidFullName(fullName))}
          />
        </Field>

        <Field
          label="Email address"
          hint="Where we'll send everything in writing"
          htmlFor="email"
          error={
            showError(isValidEmail(email))
              ? "Check the email address — it looks incomplete"
              : undefined
          }
        >
          <InputWithIcon
            icon={<Mail className="size-4.5" />}
            id="email"
            type="email"
            inputMode="email"
            value={email}
            onChange={(value) => setContact({ email: value })}
            placeholder="maria@freshcuts.com"
            autoComplete="email"
            invalid={showError(isValidEmail(email))}
          />
        </Field>

        <Field
          label="Phone number"
          hint="For when a call is quicker"
          htmlFor="phone"
          error={
            showError(isValidPhone(phone))
              ? "Add a US phone number we can reach you on"
              : undefined
          }
        >
          <PhoneInput
            id="phone"
            value={phone}
            onChange={(value) => setContact({ phone: value })}
            placeholder="(305) 555-0142"
            invalid={showError(isValidPhone(phone))}
            className="h-12 text-base"
          />
        </Field>

        {profile.businessName.trim() ? (
          <p className="rounded-xl border border-border bg-card px-4 py-3.5 text-sm leading-relaxed text-muted-foreground">
            Sending as{" "}
            <span className="font-medium text-foreground">
              {profile.businessName.trim()}
            </span>
            {profile.location.trim() ? `, ${profile.location.trim()}` : null}.
          </p>
        ) : null}
      </div>
    </StepFrame>
  );
}

function InputWithIcon({
  icon,
  id,
  value,
  onChange,
  invalid,
  ...props
}: {
  icon: React.ReactNode;
  id: string;
  value: string;
  onChange: (value: string) => void;
  invalid?: boolean;
} & Omit<React.ComponentProps<typeof Input>, "id" | "value" | "onChange">) {
  return (
    <div className="relative">
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground"
      >
        {icon}
      </span>
      <Input
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className="h-12 pl-11 text-base"
        {...props}
      />
    </div>
  );
}
