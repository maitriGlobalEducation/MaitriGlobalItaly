import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "./Navbar";

const Hero = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage?.startsWith("it") ? "it" : "en";

  const menuItems = [
    { label: t("navigation.home"), href: "#" },
    { label: t("navigation.about"), href: "#about" },
    { label: t("navigation.services"), href: "#services" },
    { label: t("navigation.whyChooseUs"), href: "#why-choose-us" },
    { label: t("navigation.eligibility"), href: "#eligibility" },
    { label: t("navigation.applicationForm"), href: "#eligibility-form" },
  ];

  return (
    <section className="relative isolate w-full min-h-[100svh] overflow-hidden bg-gray-900">
      {/* Video Background */}
      <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none">
        <video
          src="/vid.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/hro.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/45" />

        {/* Additional Gradient for Better Text Visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/35" />
      </div>

      <Navbar menuItems={menuItems} />

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-[100svh] w-full flex-col items-center justify-center px-5 sm:px-8 pt-10 pb-12 sm:pt-36 md:pt-28 md:pb-16 text-center">
        {/* Heading */}
        <h1 className="max-w-5xl text-white text-[clamp(2.15rem,7vw,4.5rem)] leading-[1.12] font-bold tracking-tight mb-5 sm:mb-6 drop-shadow-2xl">
          <span className="block sm:inline sm:whitespace-nowrap">
            {t("hero.title")}
          </span>{" "}
          <span>{t("hero.brand")}</span>
        </h1>

        {/* Description */}
        <p className="max-w-3xl text-white text-base sm:text-xl md:text-2xl lg:text-3xl leading-relaxed font-medium mb-7 sm:mb-9 drop-shadow-xl">
          {t("hero.description")}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full max-w-xl justify-center items-stretch sm:items-center">
          <a
            href="#eligibility"
            className="group inline-flex items-center justify-center min-h-12 sm:min-h-14 bg-blue-200 text-gray-950 font-semibold text-sm sm:text-base px-7 py-3.5 sm:py-4 rounded-full shadow-lg hover:bg-blue-300 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 w-full sm:w-auto text-center"
          >
            {t("hero.eligibilityButton")}
          </a>

          <a
            href="#eligibility-form"
            className="group inline-flex items-center justify-center min-h-12 sm:min-h-14 bg-yellow-400 text-gray-950 font-semibold text-sm sm:text-base px-7 py-3.5 sm:py-4 rounded-full shadow-lg hover:bg-yellow-500 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 w-full sm:w-auto text-center"
          >
            {t("hero.applicationButton")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
