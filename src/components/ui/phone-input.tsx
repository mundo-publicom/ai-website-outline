"use client";

import IntlTelInput from "@intl-tel-input/react";
import "intl-tel-input/styles";
import { inputClassName } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/**
 * A US phone field that formats itself as the merchant types — "3055550142"
 * becomes "(305) 555-0142" under the cursor.
 *
 * The country is pinned to `us` and cannot be changed: `initialCountry` sets
 * it, `onlyCountries` stops the library re-detecting another one from what is
 * typed, and `countrySelectorMode: "OFF"` removes the picker. The US flag is
 * still shown, so the fixed country is visible — but with the selector off the
 * library renders it as a plain `div` rather than a button, so there is nothing
 * to click and no way to land on another country. It also measures that flag
 * and sets the input's left padding itself, which is why this field carries no
 * leading icon of its own.
 *
 * `value` and `onChange` speak E.164 ("+13055550142"), which is what the
 * library treats as the canonical number. The formatted text is a display
 * detail owned by the input itself.
 */
export function PhoneInput({
  id,
  value,
  onChange,
  placeholder,
  invalid,
  className,
}: {
  id: string;
  value: string;
  onChange: (e164: string) => void;
  placeholder?: string;
  invalid?: boolean;
  className?: string;
}) {
  return (
    <IntlTelInput
      initialCountry="us"
      onlyCountries={["us"]}
      countrySelectorMode="OFF"
      separateDialCode={false}
      formatAsYouType
      // Refuses keystrokes that could not belong to a US number, and stops at
      // the correct length, so the field can't hold obvious nonsense.
      strictMode
      numberDisplayFormat="NATIONAL"
      loadUtils={() => import("intl-tel-input/utils")}
      value={value}
      onChangeNumber={onChange}
      inputProps={{
        id,
        placeholder,
        autoComplete: "tel",
        "aria-invalid": invalid || undefined,
        "aria-describedby": invalid ? `${id}-error` : undefined,
        className: cn(inputClassName, className),
      }}
    />
  );
}
