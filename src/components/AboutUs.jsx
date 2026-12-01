import React from "react";
import { useTranslation } from "react-i18next";

const AboutUs = () => {
  const { t } = useTranslation();

  return (
    <>
      <div className="w-full h-6 bg-green-600"></div>

      <section
        id="about"
        className="w-full min-h-0 bg-white flex flex-col items-center mt-[15px] mb-[15px] mx-4 lg:mx-0"
      >
        <div className="container mx-auto flex flex-col lg:flex-row items-stretch px-0 lg:px-10 pr-10 m-0">
          {/* Left: Image */}
          <div
            className="lg:w-1/2 w-full flex items-center justify-center lg:mb-0 m-0 p-0"
            data-aos="fade-right"
          >
            <img
              src="/aboutus.jpg"
              alt={t("about.imageAlt")}
              className="max-w-full max-h-[480px] w-full md:w-[420px] h-auto object-contain rounded-xl shadow-md mx-auto"
            />
          </div>

          {/* Right: Heading and Text Content */}
          <div
            className="lg:w-1/2 w-full flex flex-col justify-center m-0 p-0 lg:pl-8 lg:pr-12 px-2 mx-2"
            data-aos="fade-left"
          >
            <h2 className="text-5xl md:text-7xl font-bold text-black text-left w-full mb-6">
              {t("about.title")}
            </h2>

            <p className="text-lg md:text-xl text-black font-normal m-0 p-0">
              {t("about.introduction.beforeNurses")}{" "}
              <span className="font-bold">
                {t("about.introduction.nurses")}
              </span>{" "}
              {t("about.introduction.and")}{" "}
              <span className="font-bold">
                {t("about.introduction.assistantNurses")}
              </span>{" "}
              {t("about.introduction.afterNurses")}{" "}
              <span className="font-bold">
                <a
                  href="https://maitriglobaleducation.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline hover:text-blue-800"
                >
                  {t("about.introduction.parentOrganization")}
                </a>
              </span>
              {t("about.introduction.afterParentOrganization")}
            </p>

            <hr className="border-gray-400 m-0 p-0 my-4" />

            <div className="m-0 p-0">
              <p className="text-lg md:text-xl text-black font-bold m-0 p-0">
                {t("about.subheading")}
              </p>

              <p className="text-lg md:text-xl text-black font-normal m-0 p-0">
                {t("about.details.beforeParentOrganization")}{" "}
                <span className="font-bold">
                  <a
                    href="https://maitriglobaleducation.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline hover:text-blue-800"
                  >
                    {t("about.details.parentOrganization")}
                  </a>
                </span>
                {t("about.details.afterParentOrganization")}
                <br />
                {t("about.details.supportBefore")}{" "}
                <span className="font-bold">{t("about.details.support")}</span>{" "}
                {t("about.details.supportAfter")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="w-full h-6 bg-red-600"></div>
    </>
  );
};

export default AboutUs;
