import React from "react";
import { useTranslation } from "react-i18next";

const AboutUs = () => {
  const { t } = useTranslation();

  return (
    <>
      {/* Top Accent */}
      <div className="h-1.5 w-full bg-green-600 sm:h-2" />

      <section
        id="about"
        className="w-full overflow-hidden bg-slate-50 py-10 sm:py-14 lg:py-16"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Left: Image */}
            <div className="relative w-full" data-aos="fade-right">
              <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-1.5 shadow-lg shadow-gray-900/10 sm:rounded-3xl sm:p-2">
                <img
                  src="/about-img.jpg"
                  alt={t("about.imageAlt")}
                  className="h-60 w-full rounded-xl object-cover object-center transition-transform duration-700 hover:scale-[1.02] sm:h-80 sm:rounded-2xl md:h-96 lg:h-[430px]"
                />
              </div>

              {/* Decorative Accent */}
              <div className="absolute -bottom-3 -left-3 -z-10 h-20 w-24 rounded-2xl bg-green-600/10 sm:-bottom-4 sm:-left-4 sm:h-28 sm:w-32" />
            </div>

            {/* Right: Content */}
            <div
              className="flex w-full flex-col justify-center"
              data-aos="fade-left"
            >
              <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-7 lg:p-8">
                {/* Heading */}
                <div className="mb-5 sm:mb-6">
                  <h2 className="text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
                    {t("about.title")}
                  </h2>

                  <div className="mt-3 h-1 w-14 rounded-full bg-green-600" />
                </div>

                {/* Introduction */}
                <p className="text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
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
                      className="text-blue-700 underline decoration-blue-200 underline-offset-4 transition-colors duration-200 hover:text-blue-900"
                    >
                      {t("about.introduction.parentOrganization")}
                    </a>
                  </span>
                  {t("about.introduction.afterParentOrganization")}
                </p>

                {/* Divider */}
                <div className="my-5 h-px w-full bg-gray-200 sm:my-6" />

                {/* Additional Information */}
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-gray-900 sm:text-lg">
                    {t("about.subheading")}
                  </h3>

                  <p className="text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                    {t("about.details.beforeParentOrganization")}{" "}
                    <span className="font-semibold">
                      <a
                        href="https://maitriglobaleducation.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 underline decoration-blue-200 underline-offset-4 transition-colors duration-200 hover:text-blue-900"
                      >
                        {t("about.details.parentOrganization")}
                      </a>
                    </span>
                    {t("about.details.afterParentOrganization")}
                    <br />
                    <span className="mt-2 inline-block">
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
        </div>
      </section>

      {/* Bottom Accent */}
      <div className="h-1.5 w-full bg-red-600 sm:h-2" />
    </>
  );
};

export default AboutUs;
