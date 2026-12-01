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
    <div className="relative w-full h-screen overflow-hidden">
      {/* Logo */}
      <a
        href="#"
        className="absolute top-16 sm:top-14 md:top-0 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center h-28 w-40 sm:h-36 sm:w-48 md:h-34 md:w-auto"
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
          <nav className="flex flex-col gap-6 text-base sm:text-lg font-semibold text-gray-800">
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

      {/* Video Background */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <video
          src="/vid.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/hro.jpg"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            border: "none",
            filter: "brightness(0.7)",
          }}
        />
      </div>

      {/* Centered Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center px-4">
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6 drop-shadow-2xl">
          {t("hero.title")} <br />
          {t("hero.brand")}
        </h1>

        <p className="text-white text-xl md:text-2xl lg:text-3xl font-medium mb-8 drop-shadow-2xl">
          {t("hero.description")}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md justify-center items-center">
          <a
            href="#eligibility"
            className="bg-blue-200 text-black font-semibold px-6 py-3 rounded-full shadow hover:bg-blue-300 transition w-full sm:w-auto text-center"
          >
            {t("hero.eligibilityButton")}
          </a>

          <a
            href="#eligibility-form"
            className="bg-yellow-400 text-black font-semibold px-6 py-3 rounded-full shadow hover:bg-yellow-500 transition w-full sm:w-auto text-center"
          >
            {t("hero.applicationButton")}
          </a>
        </div>
      </div>

      {/* Slide-in Animation */}
      <style>{`
        @keyframes slide-in {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        .animate-slide-in {
          animation: slide-in 0.3s cubic-bezier(0.4,0,0.2,1);
        }
      `}</style>
    </div>
  );
};

export default Hero;
