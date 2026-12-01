import React from "react";
import { useTranslation } from "react-i18next";

const AboutUs = () => {
  const { t } = useTranslation();

  return (
    <>
      {/* Top Accent */}
      <div className="w-full h-2 sm:h-3 bg-green-600" />

      <section id="about" className="w-full bg-white py-10 sm:py-16 lg:py-20">
        <div className="container mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row items-center gap-7 sm:gap-12 lg:gap-14">
            {/* Left: Image */}
            <div
              className="w-full lg:w-1/2 flex items-center justify-center"
              data-aos="fade-right"
            >
              <div className="w-full max-w-xl overflow-hidden rounded-2xl shadow-lg">
                <img
                  src="/aboutus.jpg"
                  alt={t("about.imageAlt")}
                  className="w-full h-60 sm:h-80 md:h-96 lg:h-[440px] object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Right: Heading and Text Content */}
            <div
              className="w-full lg:w-1/2 flex flex-col justify-center"
              data-aos="fade-left"
            >
              {/* Heading */}
              <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-4 sm:mb-7">
                {t("about.title")}
              </h2>

              {/* Introduction */}
              <p className="text-sm sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                {t("about.introduction.beforeNurses")}{" "}
                <span className="font-semibold text-gray-900">
                  {t("about.introduction.nurses")}
                </span>{" "}
                {t("about.introduction.and")}{" "}
                <span className="font-semibold text-gray-900">
                  {t("about.introduction.assistantNurses")}
                </span>{" "}
                {t("about.introduction.afterNurses")}{" "}
                <span className="font-semibold">
                  <a
                    href="https://maitriglobaleducation.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline underline-offset-4 decoration-blue-300 hover:text-blue-800 transition-colors"
                  >
                    {t("about.introduction.parentOrganization")}
                  </a>
                </span>
                {t("about.introduction.afterParentOrganization")}
              </p>

              {/* Divider */}
              <div className="w-full h-px bg-gray-200 my-5 sm:my-7" />

              {/* Additional Information */}
              <div className="space-y-2 sm:space-y-3">
                <h3 className="text-base sm:text-xl font-bold text-gray-900">
                  {t("about.subheading")}
                </h3>

                <p className="text-sm sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                  {t("about.details.beforeParentOrganization")}{" "}
                  <span className="font-semibold">
                    <a
                      href="https://maitriglobaleducation.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline underline-offset-4 decoration-blue-300 hover:text-blue-800 transition-colors"
                    >
                      {t("about.details.parentOrganization")}
                    </a>
                  </span>
                  {t("about.details.afterParentOrganization")}
                  <br />
                  <span className="inline-block mt-2">
                    {t("about.details.supportBefore")}{" "}
                    <span className="font-semibold text-gray-900">
                      {t("about.details.support")}
                    </span>{" "}
                    {t("about.details.supportAfter")}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Accent */}
      <div className="w-full h-2 sm:h-3 bg-red-600" />
    </>
  );
};

export default AboutUs;
