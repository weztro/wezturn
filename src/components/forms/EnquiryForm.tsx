"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { enquirySchema, type EnquiryFormValues } from "@/lib/validation/schemas";
import { createEnquiry } from "@/lib/firestore/cmsService";
import { useSite } from "@/context/SiteContext";

const BUDGET_OPTIONS = {
  INR: [
    "Under ₹25,000",
    "₹25,000 – ₹75,000",
    "₹75,000 – ₹2,00,000",
    "₹2,00,000 – ₹5,00,000",
    "₹5,00,000+",
    "Not sure yet",
  ],
  USD: [
    "Under $1,500",
    "$1,500 – $5,000",
    "$5,000 – $15,000",
    "$15,000 – $35,000",
    "$35,000+",
    "Not sure yet",
  ],
} as const;

export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const { services } = useSite();
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      businessName: "",
      serviceRequired: defaultService || (services[0]?.title ?? "Website Development"),
      budgetRange: BUDGET_OPTIONS.INR[1],
      projectDescription: "",
      preferredContactMethod: "Email",
      website: "",
    },
  });

  const onSubmit = async (data: EnquiryFormValues) => {
    setSubmitError(null);
    try {
      // Server-side validation check
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Validation failed");
      }

      // Persist securely to Firestore
      await createEnquiry({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        businessName: data.businessName || "",
        serviceRequired: data.serviceRequired,
        budgetRange: data.budgetRange,
        projectDescription: data.projectDescription,
        preferredContactMethod: data.preferredContactMethod,
      });

      setSubmitted(true);
      reset();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Could not submit your enquiry. Please try again."
      );
    }
  };

  if (submitted) {
    return (
      <div className="wz-surface p-8 sm:p-10 text-center space-y-4">
        <CheckCircle2 className="h-12 w-12 mx-auto text-emerald-400" />
        <h3 className="text-2xl font-bold">Enquiry Received!</h3>
        <p className="text-sm sm:text-base max-w-md mx-auto" style={{ color: "var(--wz-muted)" }}>
          Thank you for reaching out to WEZTURN. Our team will review your project
          requirements and contact you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-white wz-gradient-bg"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border px-4 py-3 text-sm bg-transparent outline-none transition-colors focus:border-[var(--wz-primary)]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="wz-surface p-6 sm:p-8 space-y-5">
      {/* Honeypot for spam protection */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            placeholder="Alex Morgan"
            className={inputClass}
            style={{ borderColor: "var(--wz-border)" }}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-rose-400">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            placeholder="alex@company.com"
            className={inputClass}
            style={{ borderColor: "var(--wz-border)" }}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
            Phone Number *
          </label>
          <input
            type="tel"
            placeholder="+1 (555) 123-4567"
            className={inputClass}
            style={{ borderColor: "var(--wz-border)" }}
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-rose-400">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
            Business / Company Name
          </label>
          <input
            type="text"
            placeholder="Acme Studio (Optional)"
            className={inputClass}
            style={{ borderColor: "var(--wz-border)" }}
            {...register("businessName")}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
            Service Required *
          </label>
          <select
            className={inputClass}
            style={{ borderColor: "var(--wz-border)", backgroundColor: "var(--wz-surface)" }}
            {...register("serviceRequired")}
          >
            {services.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other / Multiple Services">Other / Multiple Services</option>
          </select>
          {errors.serviceRequired && (
            <p className="mt-1 text-xs text-rose-400">
              {errors.serviceRequired.message}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider">
              Budget Range *
            </label>
            <div className="inline-flex rounded-md border overflow-hidden text-[11px] font-semibold" style={{ borderColor: "var(--wz-border)" }}>
              {(["INR", "USD"] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => {
                    setCurrency(curr);
                    setValue("budgetRange", BUDGET_OPTIONS[curr][1]);
                  }}
                  className={`px-2 py-0.5 transition-colors ${
                    currency === curr
                      ? "bg-[var(--wz-primary)] text-white"
                      : "opacity-70 hover:opacity-100"
                  }`}
                >
                  {curr === "INR" ? "INR (₹)" : "USD ($)"}
                </button>
              ))}
            </div>
          </div>
          <select
            className={inputClass}
            style={{ borderColor: "var(--wz-border)", backgroundColor: "var(--wz-surface)" }}
            {...register("budgetRange")}
          >
            {BUDGET_OPTIONS[currency].map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
          Preferred Contact Method *
        </label>
        <div className="flex flex-wrap gap-3">
          {(["Email", "Phone", "WhatsApp"] as const).map((method) => (
            <label
              key={method}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium cursor-pointer"
              style={{ borderColor: "var(--wz-border)" }}
            >
              <input
                type="radio"
                value={method}
                {...register("preferredContactMethod")}
                className="accent-[var(--wz-primary)]"
              />
              <span>{method}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
          Project Description *
        </label>
        <textarea
          rows={4}
          placeholder="Tell us about your goals, timeline, and what you want to build..."
          className={inputClass}
          style={{ borderColor: "var(--wz-border)" }}
          {...register("projectDescription")}
        />
        {errors.projectDescription && (
          <p className="mt-1 text-xs text-rose-400">
            {errors.projectDescription.message}
          </p>
        )}
      </div>

      {submitError && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-300">
          {submitError}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 px-6 text-sm font-semibold text-white wz-gradient-bg shadow-lg transition-all hover:opacity-95 disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Submit Project Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
