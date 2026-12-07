"use client";

import type { Locale } from "@/i18n/routing";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { z } from "zod";
import { useToast } from "@/components/ui/Toast";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

// Frontend-only simulation. Real email/API integration required before launch.
// The form validates and simulates submission client-side; no network call is
// made and no email is actually sent. Replace `simulateSubmit` with a real
// fetch to an API route or email service before going live.

const countryCodes = [
  { value: "+880", label: "BD", key: "BD" },
  { value: "+1", label: "US", key: "US" },
  { value: "+91", label: "IN", key: "IN" },
  { value: "+44", label: "GB", key: "GB" },
  { value: "+971", label: "AE", key: "AE" },
  { value: "+", label: "Other", key: "OTHER" },
] as const;

const countries = ["BD", "US", "IN", "GB", "AE", "OTHER"] as const;

export function ContactForm() {
  const t = useTranslations("ContactForm");
  const tContact = useTranslations("ContactPage");
  const tCountries = useTranslations("Countries");
  const locale = useLocale() as Locale;
  const { show } = useToast();
  const [submitted, setSubmitted] = useState(false);

  type Category =
    | "architecture"
    | "interior-design"
    | "exterior-design"
    | "software-development"
    | "web-development"
    | "mobile-app";

  const schema = z
    .object({
      fullName: z.string().min(2, t("errMinLength", { min: 2 })),
      email: z.string().email(t("errEmail")),
      countryCode: z.string(),
      phone: z.string().min(6, t("errPhone")),
      country: z.string(),
      companyName: z.string().optional(),
      projectCategory: z.string(),
      budgetRange: z.string().min(1, t("errRequired")),
      preferredCurrency: z.string(),
      projectDescription: z.string().min(20, t("errMinDescription")),
      expectedTimeline: z.string().min(1, t("errRequired")),
      // Conditional fields (validated via superRefine below)
      propertyType: z.string().optional(),
      landArea: z.string().optional(),
      projectLocation: z.string().optional(),
      spaceArea: z.string().optional(),
      preferredStyle: z.string().optional(),
      productType: z.string().optional(),
      targetPlatform: z.string().optional(),
      requiredFeatures: z.string().optional(),
    })
    .superRefine((data, ctx) => {
      const cat = data.projectCategory as Category;
      const req = (val: string | undefined, path: keyof typeof data) => {
        if (!val || val.trim() === "") {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: t("errRequired"),
            path: [path],
          });
        }
      };
      if (cat === "architecture" || cat === "exterior-design") {
        req(data.propertyType, "propertyType");
        req(data.landArea, "landArea");
        req(data.projectLocation, "projectLocation");
      } else if (cat === "interior-design") {
        req(data.propertyType, "propertyType");
        req(data.spaceArea, "spaceArea");
        req(data.preferredStyle, "preferredStyle");
      } else {
        req(data.productType, "productType");
        req(data.targetPlatform, "targetPlatform");
        req(data.requiredFeatures, "requiredFeatures");
      }
    });

  type FormValues = z.input<typeof schema>;

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      countryCode: "+880",
      phone: "",
      country: "BD",
      companyName: "",
      projectCategory: "architecture",
      budgetRange: "",
      preferredCurrency: "BDT",
      projectDescription: "",
      expectedTimeline: "",
      propertyType: "",
      landArea: "",
      projectLocation: "",
      spaceArea: "",
      preferredStyle: "",
      productType: "",
      targetPlatform: "",
      requiredFeatures: "",
    },
  });

  const category = watch("projectCategory") as Category;

  const isArch =
    category === "architecture" || category === "exterior-design";
  const isInterior = category === "interior-design";
  const isTech =
    category === "software-development" ||
    category === "web-development" ||
    category === "mobile-app";

  const onSubmit = async (_values: FormValues) => {
    // Simulate a network round-trip so the loading state is visible.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSubmitted(true);
    show({
      title: tContact("successTitle"),
      body: tContact("successBody"),
      variant: "success",
    });
    reset();
  };

  const fieldClass = (hasError: boolean) =>
    cn("field", hasError && "field-error");

  const categoryOptions: { value: Category; labelKey: string }[] = [
    { value: "architecture", labelKey: "catArchitecture" },
    { value: "interior-design", labelKey: "catInteriorDesign" },
    { value: "exterior-design", labelKey: "catExteriorDesign" },
    { value: "software-development", labelKey: "catSoftwareDevelopment" },
    { value: "web-development", labelKey: "catWebDevelopment" },
    { value: "mobile-app", labelKey: "catMobileApp" },
  ];

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-lg border border-[var(--color-border)] bg-white p-6 sm:p-8"
      aria-label={tContact("formTitle")}
    >
      {submitted ? (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 p-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 text-emerald-600" aria-hidden="true" />
            <div>
              <h3 className="text-[1.1rem] font-bold text-emerald-900">
                {tContact("successTitle")}
              </h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-emerald-800">
                {tContact("successBody")}
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn btn-outline mt-4"
              >
                {tContact("resetForm")}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <fieldset className={submitted ? "hidden" : ""} disabled={submitted}>
        <legend className="sr-only">{tContact("formTitle")}</legend>

        {/* Identity */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="field-label">
              {t("fullName")} <span className="text-red-600">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              className={fieldClass(!!errors.fullName)}
              placeholder={t("fullNamePlaceholder")}
              {...register("fullName")}
              aria-invalid={!!errors.fullName}
            />
            {errors.fullName ? (
              <p className="field-error-text">{errors.fullName.message}</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="email" className="field-label">
              {t("email")} <span className="text-red-600">*</span>
            </label>
            <input
              id="email"
              type="email"
              className={fieldClass(!!errors.email)}
              placeholder={t("emailPlaceholder")}
              {...register("email")}
              aria-invalid={!!errors.email}
            />
            {errors.email ? (
              <p className="field-error-text">{errors.email.message}</p>
            ) : null}
          </div>
        </div>

        {/* Phone with country code */}
        <div className="mt-4 grid gap-4 sm:grid-cols-[10rem_1fr]">
          <div>
            <label htmlFor="countryCode" className="field-label">
              {t("countryCode")} <span className="text-red-600">*</span>
            </label>
            <select
              id="countryCode"
              className={fieldClass(!!errors.countryCode)}
              {...register("countryCode")}
            >
              {countryCodes.map((c) => (
                <option key={c.key} value={c.value}>
                  {tCountries(c.key)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="phone" className="field-label">
              {t("phone")} <span className="text-red-600">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              className={fieldClass(!!errors.phone)}
              placeholder={t("phonePlaceholder")}
              {...register("phone")}
              aria-invalid={!!errors.phone}
            />
            {errors.phone ? (
              <p className="field-error-text">{errors.phone.message}</p>
            ) : null}
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="country" className="field-label">
              {t("country")} <span className="text-red-600">*</span>
            </label>
            <select
              id="country"
              className={fieldClass(!!errors.country)}
              {...register("country")}
            >
              {countries.map((c) => (
                <option key={c} value={c}>
                  {tCountries(c)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="companyName" className="field-label">
              {t("companyName")}
            </label>
            <input
              id="companyName"
              type="text"
              className={fieldClass(!!errors.companyName)}
              placeholder={t("companyNamePlaceholder")}
              {...register("companyName")}
            />
          </div>
        </div>

        {/* Project category */}
        <div className="mt-4">
          <label htmlFor="projectCategory" className="field-label">
            {t("projectCategory")} <span className="text-red-600">*</span>
          </label>
          <select
            id="projectCategory"
            className={fieldClass(!!errors.projectCategory)}
            {...register("projectCategory")}
          >
            {categoryOptions.map((c) => (
              <option key={c.value} value={c.value}>
                {t(c.labelKey)}
              </option>
            ))}
          </select>
        </div>

        {/* Conditional fields */}
        {isArch ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="propertyType" className="field-label">
                {t("propertyType")} <span className="text-red-600">*</span>
              </label>
              <select
                id="propertyType"
                className={fieldClass(!!errors.propertyType)}
                {...register("propertyType")}
              >
                <option value="">{t("propertyTypePlaceholder")}</option>
                <option value="residential">{t("propResidential")}</option>
                <option value="commercial">{t("propCommercial")}</option>
                <option value="institutional">{t("propInstitutional")}</option>
                <option value="mixed">{t("propMixed")}</option>
              </select>
              {errors.propertyType ? (
                <p className="field-error-text">{errors.propertyType.message}</p>
              ) : null}
            </div>
            <div>
              <label htmlFor="landArea" className="field-label">
                {t("landArea")} <span className="text-red-600">*</span>
              </label>
              <input
                id="landArea"
                type="text"
                className={fieldClass(!!errors.landArea)}
                placeholder={t("landAreaPlaceholder")}
                {...register("landArea")}
              />
              {errors.landArea ? (
                <p className="field-error-text">{errors.landArea.message}</p>
              ) : null}
            </div>
            <div>
              <label htmlFor="projectLocation" className="field-label">
                {t("projectLocation")} <span className="text-red-600">*</span>
              </label>
              <input
                id="projectLocation"
                type="text"
                className={fieldClass(!!errors.projectLocation)}
                placeholder={t("projectLocationPlaceholder")}
                {...register("projectLocation")}
              />
              {errors.projectLocation ? (
                <p className="field-error-text">{errors.projectLocation.message}</p>
              ) : null}
            </div>
          </div>
        ) : null}

        {isInterior ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="propertyType" className="field-label">
                {t("propertyType")} <span className="text-red-600">*</span>
              </label>
              <select
                id="propertyType"
                className={fieldClass(!!errors.propertyType)}
                {...register("propertyType")}
              >
                <option value="">{t("propertyTypePlaceholder")}</option>
                <option value="residential">{t("propResidential")}</option>
                <option value="commercial">{t("propCommercial")}</option>
                <option value="institutional">{t("propInstitutional")}</option>
                <option value="mixed">{t("propMixed")}</option>
              </select>
              {errors.propertyType ? (
                <p className="field-error-text">{errors.propertyType.message}</p>
              ) : null}
            </div>
            <div>
              <label htmlFor="spaceArea" className="field-label">
                {t("spaceArea")} <span className="text-red-600">*</span>
              </label>
              <input
                id="spaceArea"
                type="text"
                className={fieldClass(!!errors.spaceArea)}
                placeholder={t("spaceAreaPlaceholder")}
                {...register("spaceArea")}
              />
              {errors.spaceArea ? (
                <p className="field-error-text">{errors.spaceArea.message}</p>
              ) : null}
            </div>
            <div>
              <label htmlFor="preferredStyle" className="field-label">
                {t("preferredStyle")} <span className="text-red-600">*</span>
              </label>
              <input
                id="preferredStyle"
                type="text"
                className={fieldClass(!!errors.preferredStyle)}
                placeholder={t("preferredStylePlaceholder")}
                {...register("preferredStyle")}
              />
              {errors.preferredStyle ? (
                <p className="field-error-text">{errors.preferredStyle.message}</p>
              ) : null}
            </div>
          </div>
        ) : null}

        {isTech ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="productType" className="field-label">
                {t("productType")} <span className="text-red-600">*</span>
              </label>
              <select
                id="productType"
                className={fieldClass(!!errors.productType)}
                {...register("productType")}
              >
                <option value="">{t("productTypePlaceholder")}</option>
                <option value="web-app">{t("prodWebApp")}</option>
                <option value="mobile-app">{t("prodMobileApp")}</option>
                <option value="desktop-app">{t("prodDesktopApp")}</option>
                <option value="api">{t("prodApi")}</option>
                <option value="automation">{t("prodAutomation")}</option>
              </select>
              {errors.productType ? (
                <p className="field-error-text">{errors.productType.message}</p>
              ) : null}
            </div>
            <div>
              <label htmlFor="targetPlatform" className="field-label">
                {t("targetPlatform")} <span className="text-red-600">*</span>
              </label>
              <select
                id="targetPlatform"
                className={fieldClass(!!errors.targetPlatform)}
                {...register("targetPlatform")}
              >
                <option value="">{t("targetPlatformPlaceholder")}</option>
                <option value="android">{t("platformAndroid")}</option>
                <option value="ios">{t("platformIOS")}</option>
                <option value="cross">{t("platformCross")}</option>
                <option value="web">{t("platformWeb")}</option>
              </select>
              {errors.targetPlatform ? (
                <p className="field-error-text">{errors.targetPlatform.message}</p>
              ) : null}
            </div>
            <div>
              <label htmlFor="requiredFeatures" className="field-label">
                {t("requiredFeatures")} <span className="text-red-600">*</span>
              </label>
              <input
                id="requiredFeatures"
                type="text"
                className={fieldClass(!!errors.requiredFeatures)}
                placeholder={t("requiredFeaturesPlaceholder")}
                {...register("requiredFeatures")}
              />
              {errors.requiredFeatures ? (
                <p className="field-error-text">{errors.requiredFeatures.message}</p>
              ) : null}
            </div>
          </div>
        ) : null}

        {/* Budget + currency + timeline */}
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="budgetRange" className="field-label">
              {t("budgetRange")} <span className="text-red-600">*</span>
            </label>
            <select
              id="budgetRange"
              className={fieldClass(!!errors.budgetRange)}
              {...register("budgetRange")}
            >
              <option value="">{t("budgetRangePlaceholder")}</option>
              <option value="under-50k">{t("budgetUnder50k")}</option>
              <option value="50-200k">{t("budget50to200k")}</option>
              <option value="200-500k">{t("budget200to500k")}</option>
              <option value="500k-1m">{t("budget500kto1m")}</option>
              <option value="above-1m">{t("budgetAbove1m")}</option>
              <option value="discuss">{t("budgetDiscuss")}</option>
            </select>
            {errors.budgetRange ? (
              <p className="field-error-text">{errors.budgetRange.message}</p>
            ) : null}
          </div>
          <div>
            <label htmlFor="preferredCurrency" className="field-label">
              {t("preferredCurrency")}
            </label>
            <select
              id="preferredCurrency"
              className={fieldClass(!!errors.preferredCurrency)}
              {...register("preferredCurrency")}
            >
              <option value="BDT">{t("currencyBDT")}</option>
              <option value="USD">{t("currencyUSD")}</option>
            </select>
          </div>
          <div>
            <label htmlFor="expectedTimeline" className="field-label">
              {t("expectedTimeline")} <span className="text-red-600">*</span>
            </label>
            <select
              id="expectedTimeline"
              className={fieldClass(!!errors.expectedTimeline)}
              {...register("expectedTimeline")}
            >
              <option value="">{t("expectedTimelinePlaceholder")}</option>
              <option value="asap">{t("timelineAsap")}</option>
              <option value="1-3m">{t("timeline1to3m")}</option>
              <option value="3-6m">{t("timeline3to6m")}</option>
              <option value="6-12m">{t("timeline6to12m")}</option>
              <option value="flexible">{t("timelineFlexible")}</option>
            </select>
            {errors.expectedTimeline ? (
              <p className="field-error-text">{errors.expectedTimeline.message}</p>
            ) : null}
          </div>
        </div>

        {/* Description */}
        <div className="mt-4">
          <label htmlFor="projectDescription" className="field-label">
            {t("projectDescription")} <span className="text-red-600">*</span>
          </label>
          <textarea
            id="projectDescription"
            rows={5}
            className={fieldClass(!!errors.projectDescription)}
            placeholder={t("projectDescriptionPlaceholder")}
            {...register("projectDescription")}
            aria-invalid={!!errors.projectDescription}
          />
          {errors.projectDescription ? (
            <p className="field-error-text">{errors.projectDescription.message}</p>
          ) : null}
        </div>

        {/* Privacy + submit */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[0.78rem] leading-relaxed text-[var(--color-ink-muted)]">
            {tContact("privacyNotice")}
          </p>
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="sm:shrink-0"
          >
            {isSubmitting ? (
              <>
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                  aria-hidden="true"
                />
                {tContact("submitting")}
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                {tContact("submit")}
              </>
            )}
          </Button>
        </div>
      </fieldset>

      {/* Locale-aware hidden marker so screen readers announce the form language */}
      <span className="sr-only" lang={locale}>
        {tContact("formSubtitle")}
      </span>
    </form>
  );
}
