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
      className="relative w-full min-h-screen bg-white flex flex-col items-center py-10 sm:py-16 lg:py-20 overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute top-0 left-0 w-full z-0 transition-[height] duration-300"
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

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="text-center mb-7 sm:mb-10 lg:mb-12">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-tight tracking-tight mb-3 sm:mb-4 drop-shadow-lg">
            {t("services.title")}
          </h2>

          <p className="text-sm sm:text-lg md:text-xl text-white leading-relaxed max-w-2xl mx-auto drop-shadow-md">
            {t("services.description.line1")}
            <br className="hidden sm:block" /> {t("services.description.line2")}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 lg:gap-7">
          {Array.isArray(services) &&
            services.map((service, idx) => {
              const Icon = icons[idx];

              return (
                <div
                  key={idx}
                  className="group flex items-center gap-3 sm:gap-5 rounded-xl sm:rounded-3xl border border-white/60 bg-white/95 p-3.5 sm:p-5 lg:p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 min-h-24 sm:min-h-32"
                >
                  {/* Icon */}
                  <div className="flex shrink-0 items-center justify-center w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-lg sm:rounded-2xl bg-red-500 shadow-sm group-hover:bg-red-600 group-hover:scale-105 transition-all duration-300">
                    {Icon && <Icon className="text-white" size={20} />}
                  </div>

                  {/* Text */}
                  <div className="flex min-w-0 flex-col justify-center">
                    <h3 className="text-sm sm:text-lg lg:text-xl font-bold text-gray-900 leading-snug mb-1 sm:mb-1.5">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed whitespace-pre-line">
                      {service.desc}
                    </p>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Eligibility Button */}
        <div className="flex justify-center mt-7 sm:mt-10 lg:mt-12">
          <a
            href="#eligibility"
            ref={buttonRef}
            className="inline-flex items-center justify-center min-h-11 sm:min-h-14 w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 bg-red-500 text-white rounded-full shadow-lg text-sm sm:text-base font-semibold hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] transition-all duration-300 text-center"
          >
            {t("services.eligibilityButton")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
