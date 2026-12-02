import React, { useRef, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FaBriefcaseMedical,
  FaFileAlt,
  FaPassport,
  FaHospitalUser,
  FaChalkboardTeacher,
  FaHandsHelping,
} from "react-icons/fa";

const icons = [
  FaBriefcaseMedical,
  FaFileAlt,
  FaPassport,
  FaHospitalUser,
  FaChalkboardTeacher,
  FaHandsHelping,
];

const Services = () => {
  const { t } = useTranslation();

  const buttonRef = useRef(null);
  const containerRef = useRef(null);
  const [bgHeight, setBgHeight] = useState(null);

  const services = t("services.items", { returnObjects: true });

  useEffect(() => {
    const updateBgHeight = () => {
      if (buttonRef.current && containerRef.current) {
        const buttonRect = buttonRef.current.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();

        const height = buttonRect.bottom - containerRect.top + 32;
        setBgHeight(height);
      }
    };

    updateBgHeight();

    const resizeObserver = new ResizeObserver(updateBgHeight);

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener("resize", updateBgHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateBgHeight);
    };
  }, [services]);

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-white py-10 sm:py-14 lg:py-16"
    >
      {/* Background Image */}
      <div
        className="absolute left-0 top-0 z-0 w-full transition-[height] duration-300"
        style={{
          height: bgHeight ? `${bgHeight}px` : "100%",
        }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(/servicebg.jpg)",
            filter: "brightness(0.35)",
          }}
        />

        <div className="absolute inset-0 bg-black/35" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-8 text-center sm:mb-10 lg:mb-12">
          <h2 className="text-2xl font-bold leading-tight tracking-tight text-white drop-shadow-lg sm:text-3xl lg:text-4xl">
            {t("services.title")}
          </h2>

          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-red-500 sm:mt-4" />

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/90 drop-shadow-md sm:text-base sm:leading-7">
            {t("services.description.line1")}
            <br className="hidden sm:block" /> {t("services.description.line2")}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5 lg:gap-6">
          {Array.isArray(services) &&
            services.map((service, idx) => {
              const Icon = icons[idx];

              return (
                <div
                  key={idx}
                  className="group relative flex min-h-24 items-center gap-3.5 overflow-hidden rounded-xl border border-white/70 bg-white/[0.96] p-4 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:bg-white hover:shadow-xl sm:min-h-28 sm:gap-5 sm:rounded-2xl sm:p-5"
                >
                  {/* Left Accent */}
                  <div className="absolute bottom-3 left-0 top-3 w-1 rounded-r-full bg-red-500 opacity-70 transition-all duration-300 group-hover:top-2 group-hover:bottom-2 group-hover:opacity-100" />

                  {/* Icon */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 ring-1 ring-red-100 transition-all duration-300 group-hover:bg-red-500 group-hover:text-white group-hover:ring-red-500 sm:h-14 sm:w-14 sm:rounded-2xl">
                    {Icon && (
                      <Icon
                        size={22}
                        className="transition-transform duration-300 group-hover:scale-110 sm:hidden"
                      />
                    )}

                    {Icon && (
                      <Icon
                        size={26}
                        className="hidden transition-transform duration-300 group-hover:scale-110 sm:block"
                      />
                    )}
                  </div>

                  {/* Text */}
                  <div className="min-w-0 flex-1">
                    <h3 className="mb-1 text-sm font-bold leading-snug text-gray-900 sm:text-base lg:text-lg">
                      {service.title}
                    </h3>

                    <p className="whitespace-pre-line text-xs leading-relaxed text-gray-600 sm:text-sm sm:leading-6">
                      {service.desc}
                    </p>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Eligibility Button */}
        <div className="mt-8 flex justify-center sm:mt-10 lg:mt-12">
          <a
            href="#eligibility"
            ref={buttonRef}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-red-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-red-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-600 hover:shadow-xl active:scale-[0.98] sm:min-h-12 sm:w-auto sm:px-10 sm:text-base"
          >
            {t("services.eligibilityButton")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
