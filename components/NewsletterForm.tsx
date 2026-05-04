"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  email: z
    .string()
    .min(1, "צריך אימייל אחד")
    .email("זה לא נראה כמו אימייל"),
});

type FormValues = z.infer<typeof schema>;

export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async () => {
    // TODO: wire to a real provider (ConvertKit / Loops / Resend Audiences)
    // when ready. For now, simulate the network round-trip.
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p
        role="status"
        className="font-mono-script text-[16px] leading-[1.6] text-[var(--color-ink)]"
      >
        נרשמתם. אני אשלח כשיהיה משהו שלא נורא לקרוא.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-4"
    >
      <label
        htmlFor="newsletter-email"
        className="font-mono-script text-[14px] tracking-[0.05em] text-[var(--color-ink)]"
      >
        אימייל
      </label>
      <input
        id="newsletter-email"
        type="email"
        dir="ltr"
        autoComplete="email"
        placeholder="your@email.com"
        aria-invalid={!!errors.email}
        aria-describedby={errors.email ? "newsletter-email-error" : undefined}
        className="bg-transparent border-0 border-b border-[var(--color-ink)] px-0 py-3 font-mono-script text-[16px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-faded)] focus:outline-none focus:border-b-2"
        {...register("email")}
      />
      {errors.email && (
        <p
          id="newsletter-email-error"
          className="font-mono-script text-[14px] italic text-[var(--color-red-pen)]"
        >
          — {errors.email.message}
        </p>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="self-start mt-4 bg-[var(--color-ink)] px-8 py-4 font-mono-script text-[14px] tracking-[0.05em] text-[var(--color-paper)] transition-colors duration-150 hover:bg-[var(--color-marker)] hover:text-[var(--color-ink)] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? "רגע..." : "תרשמו אותי לטיוטה"}
      </button>
    </form>
  );
}
