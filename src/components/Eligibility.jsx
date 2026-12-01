import React from "react";
import { useTranslation } from "react-i18next";
import { FaCheckCircle } from "react-icons/fa";

const Eligibility = () => {
  const { t } = useTranslation();

  const eligibilityPoints = t("eligibility.points", {
    returnObjects: true,
  });

  return (
    <section className="w-full flex justify-center" id="eligibility">
      <div className="max-w-7xl w-full mx-auto px-4 bg-white rounded-3xl shadow-2xl p-10 md:p-16 flex flex-col mb-30 items-center border-t-8 border-blue-500 relative">
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-blue-500 rounded-full p-3 shadow-xl">
          <FaCheckCircle className="text-white text-4xl" />
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-4 mb-2 text-center">
          {t("eligibility.title")}
        </h2>

        <p className="text-lg text-gray-600 mb-4 text-center">
          {t("eligibility.description")}
        </p>

        <ul className="mt-2 space-y-6 w-full">
          {eligibilityPoints.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-4 text-lg md:text-xl text-gray-800"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <span className="mt-1 text-blue-500">
                <FaCheckCircle size={28} />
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
