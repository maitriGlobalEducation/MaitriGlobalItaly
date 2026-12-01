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
      className="w-full flex justify-center px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16"
    >
      <div className="relative w-full max-w-7xl mx-auto bg-white rounded-2xl sm:rounded-3xl shadow-xl border-t-6 sm:border-t-8 border-blue-500 px-5 sm:px-8 md:px-12 lg:px-16 pt-12 sm:pt-14 md:pt-16 pb-8 sm:pb-12 lg:pb-14 flex flex-col items-center mb-10 sm:mb-16 lg:mb-20">
        {/* Floating Icon */}
        <div className="absolute -top-7 sm:-top-8 left-1/2 -translate-x-1/2 bg-blue-500 rounded-full p-3 sm:p-3.5 shadow-lg">
          <FaCheckCircle className="text-white text-3xl sm:text-4xl" />
        </div>

        {/* Heading */}
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight text-center mb-3">
          {t("eligibility.title")}
        </h2>

        {/* Description */}
        <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed text-center max-w-3xl mb-6 sm:mb-8">
          {t("eligibility.description")}
        </p>

        {/* Eligibility Checklist */}
        <ul className="w-full max-w-5xl space-y-4 sm:space-y-5 lg:space-y-6">
          {Array.isArray(eligibilityPoints) &&
            eligibilityPoints.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 sm:gap-4 text-sm sm:text-base lg:text-xl text-gray-800 leading-relaxed"
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <span className="shrink-0 mt-1 text-blue-500">
                  <FaCheckCircle className="text-lg sm:text-2xl lg:text-3xl" />
                </span>

                <span>{point}</span>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
};

export default Eligibility;
