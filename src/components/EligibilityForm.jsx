import React, { useState, useRef, useEffect, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useTranslation } from "react-i18next";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const EligibilityForm = () => {
  const { t, i18n } = useTranslation();

  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const videoRef = useRef(null);

  const steps = [
    "personalInformation",
    "professionalInfo",
    "languageAvailability",
    "additionalInfo",
  ];

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5;
    }
  }, []);

  // Validation schemas
  // Re-created when the selected language changes.
  const schemas = useMemo(
    () => [
      yup.object().shape({
        fullName: yup
          .string()
          .required(t("eligibilityForm.validation.fullNameRequired")),

        dob: yup
          .date()
          .typeError(t("eligibilityForm.validation.dobRequired"))
          .max(new Date(), t("eligibilityForm.validation.dobFuture"))
          .required(t("eligibilityForm.validation.dobRequired")),

        gender: yup
          .string()
          .required(t("eligibilityForm.validation.genderRequired")),

        nationality: yup
          .string()
          .required(t("eligibilityForm.validation.nationalityRequired")),

        country: yup
          .string()
          .required(t("eligibilityForm.validation.countryRequired")),

        phone: yup
          .string()
          .required(t("eligibilityForm.validation.phoneRequired")),

        email: yup
          .string()
          .email(t("eligibilityForm.validation.invalidEmail"))
          .required(t("eligibilityForm.validation.emailRequired")),
      }),

      yup.object().shape({
        position: yup
          .string()
          .required(t("eligibilityForm.validation.positionRequired")),

        qualification: yup
          .string()
          .required(t("eligibilityForm.validation.qualificationRequired")),

        graduationYear: yup
          .date()
          .typeError(t("eligibilityForm.validation.graduationYearRequired"))
          .required(t("eligibilityForm.validation.graduationYearRequired")),

        registered: yup
          .string()
          .required(t("eligibilityForm.validation.selectOption")),

        documentsReady: yup
          .string()
          .required(t("eligibilityForm.validation.selectOption")),

        passportStatus: yup
          .string()
          .required(t("eligibilityForm.validation.selectOption")),
      }),

      yup.object().shape({
        studiedItalian: yup
          .string()
          .required(t("eligibilityForm.validation.selectOption")),

        mode: yup
          .string()
          .required(t("eligibilityForm.validation.selectOption")),

        availableDate: yup
          .date()
          .typeError(t("eligibilityForm.validation.availableDateRequired"))
          .min(new Date(), t("eligibilityForm.validation.availableDatePast"))
          .required(t("eligibilityForm.validation.availableDateRequired")),
      }),

      yup.object().shape({
        notes: yup.string(),
      }),
    ],
    [t, i18n.language],
  );

  const {
    register,
    handleSubmit,
    control,
    trigger,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schemas[step]),
    mode: "onChange",
  });

  const handleNext = async () => {
    const valid = await trigger();

    if (valid) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const onSubmit = async (data) => {
    if (step === steps.length - 1) {
      const valid = await trigger();

      if (!valid) return;

      setIsSubmitting(true);

      const allData = { ...getValues(), ...data };

      const payload = {
        fullName: allData.fullName,
        dateOfBirth: allData.dob?.toISOString?.().split("T")[0],
        gender: allData.gender,
        nationality: allData.nationality,
        currentCountry: allData.country,
        phone: allData.phone,
        email: allData.email,
        position: allData.position,
        qualification: allData.qualification,
        yearOfGraduation:
          allData.graduationYear?.getFullYear?.() || allData.graduationYear,
        councilRegistered: allData.registered,
        docsReady: allData.documentsReady,
        passportStatus: allData.passportStatus,
        italianKnowledge: allData.studiedItalian,
        languageMode: allData.mode,
        availabilityDate: allData.availableDate?.toISOString?.().split("T")[0],
        notes: allData.notes || "",
      };

      try {
        const response = await fetch(`${API_BASE_URL}/api/form`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          setSubmitted(true);
        } else {
          const errorData = await response.json();
          console.error("Submission failed:", errorData);

          alert(t("eligibilityForm.messages.submissionFailed"));
        }
      } catch (error) {
        console.error("Network error:", error);

        alert(t("eligibilityForm.messages.networkError"));
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const inputStyle =
    "bg-white text-gray-800 border border-gray-300 rounded px-4 py-2 w-full focus:outline-none focus:ring-1 focus:ring-blue-400";

  const labelStyle = "text-sm text-gray-700 mb-2 block font-medium";

  const progressPercent = ((step + 1) / steps.length) * 100;

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden"
      id="eligibility-form"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 z-0 h-full w-full object-cover brightness-70 blur-[1px]"
      >
        <source src="/formbg.mp4" type="video/mp4" />
        {t("eligibilityForm.messages.videoUnsupported")}
      </video>

      {/* Form Container */}
      <div className="relative z-20 flex min-h-screen items-center justify-center px-3 py-6 sm:px-6 sm:py-10">
        <div className="relative w-full max-w-4xl rounded-lg bg-white p-4 pt-24 text-gray-900 shadow-2xl sm:p-6 sm:pt-8 md:p-10">
          {/* Logo */}
          <a
            href="#"
            className="absolute left-2 top-2 z-10 flex h-20 w-20 items-center justify-center p-1 sm:left-3 sm:top-3 sm:h-28 sm:w-28 sm:p-2"
          >
            <img
              src="/logomtg.png"
              alt={t("eligibilityForm.logoAlt")}
              className="h-full w-full object-contain"
            />
          </a>

          {/* Form Title */}
          {!submitted && (
            <h2 className="mb-5 text-2xl font-bold leading-tight text-green-700 sm:mb-6 sm:pl-28 sm:text-3xl md:text-4xl">
              {t("eligibilityForm.title")}
            </h2>
          )}

          {!submitted && (
            <div className="mb-5 sm:mb-6">
              <div className="h-1.5 overflow-hidden rounded-full bg-gray-200 sm:h-2">
                <div
                  className="h-full bg-green-600 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <p className="mt-2 text-center text-xs text-gray-500 sm:text-sm">
                {t("eligibilityForm.progress", {
                  current: step + 1,
                  total: steps.length,
                })}
                : <strong>{t(`eligibilityForm.steps.${steps[step]}`)}</strong>
              </p>
            </div>
          )}

          {/* Submitted Successfully */}
          {submitted ? (
            <div className="py-14 text-center sm:py-20">
              <h2 className="mb-3 text-2xl font-bold text-green-700 sm:mb-4 sm:text-3xl">
                {t("eligibilityForm.messages.thankYou")}
              </h2>

              <p className="text-sm text-gray-700 sm:text-lg">
                {t("eligibilityForm.messages.success")}
              </p>
            </div>
          ) : (
            <form className="space-y-5 sm:space-y-6">
              {/* Step 1: Personal Information */}
              {step === 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.fullName")}
                    </label>

                    <input {...register("fullName")} className={inputStyle} />

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.fullName?.message}
                    </p>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.dob")}
                    </label>

                    <Controller
                      name="dob"
                      control={control}
                      render={({ field }) => (
                        <DatePicker
                          placeholderText={t(
                            "eligibilityForm.placeholders.date",
                          )}
                          selected={field.value}
                          onChange={field.onChange}
                          className={inputStyle}
                          dateFormat="dd-MM-yyyy"
                          showMonthDropdown
                          showYearDropdown
                          dropdownMode="select"
                          maxDate={new Date()}
                        />
                      )}
                    />

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.dob?.message}
                    </p>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.gender")}
                    </label>

                    <select {...register("gender")} className={inputStyle}>
                      <option value="">
                        {t("eligibilityForm.placeholders.selectGender")}
                      </option>
                      <option value="Male">
                        {t("eligibilityForm.options.male")}
                      </option>
                      <option value="Female">
                        {t("eligibilityForm.options.female")}
                      </option>
                      <option value="Other">
                        {t("eligibilityForm.options.other")}
                      </option>
                    </select>

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.gender?.message}
                    </p>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.nationality")}
                    </label>

                    <input
                      {...register("nationality")}
                      className={inputStyle}
                    />

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.nationality?.message}
                    </p>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.country")}
                    </label>

                    <input {...register("country")} className={inputStyle} />

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.country?.message}
                    </p>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.phone")}
                    </label>

                    <input {...register("phone")} className={inputStyle} />

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.phone?.message}
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.email")}
                    </label>

                    <input {...register("email")} className={inputStyle} />

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.email?.message}
                    </p>
                  </div>
                </div>
              )}

              {/* Step 2: Professional Information */}
              {step === 1 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.position")}
                    </label>

                    <select {...register("position")} className={inputStyle}>
                      <option value="">
                        {t("eligibilityForm.placeholders.selectPosition")}
                      </option>
                      <option value="Registered Nurse">
                        {t("eligibilityForm.options.registeredNurse")}
                      </option>
                      <option value="Assistant Nurse">
                        {t("eligibilityForm.options.assistantNurse")}
                      </option>
                      <option value="Other">
                        {t("eligibilityForm.options.other")}
                      </option>
                    </select>

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.position?.message}
                    </p>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.qualification")}
                    </label>

                    <select
                      {...register("qualification")}
                      className={inputStyle}
                    >
                      <option value="">
                        {t("eligibilityForm.placeholders.selectQualification")}
                      </option>
                      <option value="B.Sc. Nursing">B.Sc. Nursing</option>
                      <option value="GNM">GNM</option>
                      <option value="ANM">ANM</option>
                      <option value="Diploma">
                        {t("eligibilityForm.options.diploma")}
                      </option>
                      <option value="Other">
                        {t("eligibilityForm.options.other")}
                      </option>
                    </select>

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.qualification?.message}
                    </p>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.graduationYear")}
                    </label>

                    <Controller
                      name="graduationYear"
                      control={control}
                      render={({ field }) => (
                        <DatePicker
                          selected={field.value}
                          onChange={field.onChange}
                          showYearPicker
                          dateFormat="yyyy"
                          placeholderText={t(
                            "eligibilityForm.placeholders.selectYear",
                          )}
                          className={inputStyle}
                        />
                      )}
                    />

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.graduationYear?.message}
                    </p>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.registered")}
                    </label>

                    <select {...register("registered")} className={inputStyle}>
                      <option value="">
                        {t("eligibilityForm.placeholders.select")}
                      </option>
                      <option value="Yes">
                        {t("eligibilityForm.options.yes")}
                      </option>
                      <option value="No">
                        {t("eligibilityForm.options.no")}
                      </option>
                      <option value="In Process">
                        {t("eligibilityForm.options.inProcess")}
                      </option>
                    </select>

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.registered?.message}
                    </p>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.documentsReady")}
                    </label>

                    <select
                      {...register("documentsReady")}
                      className={inputStyle}
                    >
                      <option value="">
                        {t("eligibilityForm.placeholders.select")}
                      </option>
                      <option value="Yes">
                        {t("eligibilityForm.options.yes")}
                      </option>
                      <option value="No">
                        {t("eligibilityForm.options.no")}
                      </option>
                      <option value="Partially">
                        {t("eligibilityForm.options.partially")}
                      </option>
                    </select>

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.documentsReady?.message}
                    </p>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.passportStatus")}
                    </label>

                    <select
                      {...register("passportStatus")}
                      className={inputStyle}
                    >
                      <option value="">
                        {t("eligibilityForm.placeholders.select")}
                      </option>
                      <option value="Yes">
                        {t("eligibilityForm.options.yes")}
                      </option>
                      <option value="No">
                        {t("eligibilityForm.options.no")}
                      </option>
                      <option value="Applied">
                        {t("eligibilityForm.options.applied")}
                      </option>
                    </select>

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.passportStatus?.message}
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Language & Availability */}
              {step === 2 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.studiedItalian")}
                    </label>

                    <select
                      {...register("studiedItalian")}
                      className={inputStyle}
                    >
                      <option value="">
                        {t("eligibilityForm.placeholders.select")}
                      </option>
                      <option value="Yes">
                        {t("eligibilityForm.options.yes")}
                      </option>
                      <option value="No">
                        {t("eligibilityForm.options.no")}
                      </option>
                      <option value="Willing to start soon">
                        {t("eligibilityForm.options.willingToStart")}
                      </option>
                    </select>

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.studiedItalian?.message}
                    </p>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.mode")}
                    </label>

                    <select {...register("mode")} className={inputStyle}>
                      <option value="">
                        {t("eligibilityForm.placeholders.select")}
                      </option>
                      <option value="Online">
                        {t("eligibilityForm.options.online")}
                      </option>
                      <option value="Offline (India)">
                        {t("eligibilityForm.options.offline")}
                      </option>
                      <option value="Not decided">
                        {t("eligibilityForm.options.notDecided")}
                      </option>
                    </select>

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.mode?.message}
                    </p>
                  </div>

                  <div>
                    <label className={labelStyle}>
                      {t("eligibilityForm.fields.availableDate")}
                    </label>

                    <Controller
                      name="availableDate"
                      control={control}
                      render={({ field }) => (
                        <DatePicker
                          selected={field.value}
                          onChange={field.onChange}
                          placeholderText={t(
                            "eligibilityForm.placeholders.date",
                          )}
                          className={inputStyle}
                          dateFormat="dd-MM-yyyy"
                          minDate={new Date()}
                        />
                      )}
                    />

                    <p className="mt-1 text-xs text-red-500 sm:text-sm">
                      {errors.availableDate?.message}
                    </p>
                  </div>
                </div>
              )}

              {/* Step 4: Additional Information */}
              {step === 3 && (
                <div>
                  <label className={labelStyle}>
                    {t("eligibilityForm.fields.notes")}
                  </label>

                  <textarea
                    {...register("notes")}
                    placeholder={t("eligibilityForm.placeholders.notes")}
                    className={`${inputStyle} h-28 resize-none`}
                  />
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between gap-3 pt-3 sm:pt-6">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={step === 0}
                  className="rounded bg-gray-300 px-4 py-2 text-sm text-gray-800 transition-colors hover:bg-gray-400 disabled:cursor-not-allowed disabled:opacity-50 sm:px-6 sm:py-2.5 sm:text-base"
                >
                  {t("eligibilityForm.buttons.back")}
                </button>

                {step < steps.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="cursor-pointer rounded bg-blue-500 px-5 py-2 text-sm text-white transition-colors hover:bg-blue-600 sm:px-6 sm:py-2.5 sm:text-base"
                  >
                    {t("eligibilityForm.buttons.next")}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit(onSubmit)}
                    disabled={isSubmitting}
                    className={`flex items-center gap-2 rounded px-5 py-2 text-sm text-white transition-colors sm:px-6 sm:py-2.5 sm:text-base ${
                      isSubmitting
                        ? "cursor-not-allowed bg-green-300"
                        : "cursor-pointer bg-green-500 hover:bg-green-600"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="h-4 w-4 animate-spin text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v8H4z"
                          />
                        </svg>

                        {t("eligibilityForm.buttons.submitting")}
                      </>
                    ) : (
                      t("eligibilityForm.buttons.submit")
                    )}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default EligibilityForm;
