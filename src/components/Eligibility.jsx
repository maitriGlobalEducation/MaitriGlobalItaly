import React from "react";
import { useTranslation } from "react-i18next";
import { FaCheckCircle } from "react-icons/fa";

const Eligibility = () => {
  const { t } = useTranslation();

  const eligibilityPoints = t("eligibility.points", {
    returnObjects: true,
  });

  return (
    <section
      id="eligibility"
      className="w-full bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-8 text-center sm:mb-10">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {t("eligibility.title")}
          </h2>

          <div className="mx-auto my-3 h-1 w-12 rounded-full bg-blue-600" />

          <p className="mx-auto max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
            {t("eligibility.description")}
          </p>
        </div>

        {/* Eligibility Box */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-lg sm:p-8 lg:p-10">
          <ul className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.isArray(eligibilityPoints) &&
              eligibilityPoints.map((point, idx) => (
                <li
                  key={idx}
                  data-aos="fade-up"
                  data-aos-delay={idx * 100}
                  className="flex items-start gap-3 border-b border-gray-100 pb-4 last:border-0 sm:last:border-b"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <FaCheckCircle className="text-sm" />
                  </span>

                  <span className="text-sm leading-6 text-gray-700">
                    {point}
                  </span>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Eligibility;
