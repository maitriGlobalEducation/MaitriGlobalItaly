import React, { useState } from "react";
import { useTranslation } from "react-i18next";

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

      {/* Logo */}
      <a
        href="#"
        aria-label="Stella HR Home"
        className="absolute top-18 sm:top-14 md:top-2 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center h-27 w-36 sm:h-34 sm:w-44 md:h-34 md:w-48 lg:h-40 lg:w-56"
      >
        <img
          src="images/StallaHRLogo-noBG.png"
          alt="Stella HR Logo"
          className="h-full w-full object-contain"
        />
      </a>

      {/* Language Switcher */}
      <div
        className={`absolute top-4 left-3 sm:top-6 sm:left-6 z-50 transition-opacity duration-200 ${
          menuOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="relative flex items-center gap-0.5 sm:gap-1 rounded-full border border-white/30 bg-black/30 p-1 sm:p-1.5 shadow-lg backdrop-blur-md">
          {/* Sliding Active Background */}
          <span
            className={`absolute top-1 bottom-1 sm:top-1.5 sm:bottom-1.5 left-1 w-[calc(50%-4px)] sm:w-[calc(50%-6px)] rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out ${
              currentLanguage === "it" ? "translate-x-full" : "translate-x-0"
            }`}
          />

          <button
            type="button"
            onClick={() => i18n.changeLanguage("en")}
            aria-label="Switch to English"
            aria-pressed={currentLanguage === "en"}
            className={`relative z-10 flex items-center gap-1.5 sm:gap-2 rounded-full px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-xs sm:text-sm font-semibold transition-colors duration-300 cursor-pointer ${
              currentLanguage === "en"
                ? "text-gray-900"
                : "text-white hover:text-white/80"
            }`}
          >
            <img
              src="flags/gb.png"
              alt=""
              className="h-3.5 w-5 sm:h-4 sm:w-6 rounded-sm object-cover"
            />
            EN
          </button>

          <button
            type="button"
            onClick={() => i18n.changeLanguage("it")}
            aria-label="Passa all'italiano"
            aria-pressed={currentLanguage === "it"}
            className={`relative z-10 flex items-center gap-1.5 sm:gap-2 rounded-full px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-xs sm:text-sm font-semibold transition-colors duration-300 cursor-pointer ${
              currentLanguage === "it"
                ? "text-gray-900"
                : "text-white hover:text-white/80"
            }`}
          >
            <img
              src="flags/it.png"
              alt=""
              className="h-3.5 w-5 sm:h-4 sm:w-6 rounded-sm object-cover"
            />
            IT
          </button>
        </div>
      </div>

      {/* Hamburger Button */}
      <button
        className="absolute top-4 right-3 sm:top-6 sm:right-6 z-[110] flex flex-col items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/25 backdrop-blur-md border border-white/20 hover:bg-black/40 transition-colors duration-200 focus:outline-none cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={
          menuOpen ? t("navigation.closeMenu") : t("navigation.openMenu")
        }
        aria-expanded={menuOpen}
      >
        <span
          className={`block w-6 sm:w-7 h-0.5 bg-white rounded transition-all duration-300 ${
            menuOpen ? "rotate-45 translate-y-1.5" : ""
          }`}
        />

        <span
          className={`block w-6 sm:w-7 h-0.5 bg-white rounded my-1 transition-all duration-300 ${
            menuOpen ? "opacity-0" : ""
          }`}
        />

        <span
          className={`block w-6 sm:w-7 h-0.5 bg-white rounded transition-all duration-300 ${
            menuOpen ? "-rotate-45 -translate-y-1.5" : ""
          }`}
        />
      </button>

      {/* Slide-in Menu */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-300 ${
          menuOpen
            ? "visible opacity-100"
            : "invisible opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 h-full w-[min(80%,320px)] bg-white shadow-2xl flex flex-col px-7 pt-24 pb-8 sm:px-8 transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <nav className="flex flex-col gap-5 sm:gap-6 text-base sm:text-lg font-semibold text-gray-800">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-blue-600 transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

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
