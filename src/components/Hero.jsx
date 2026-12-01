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
        className="absolute top-0 left-1/2 -translate-x-1/2 z-30 flex items-center h-42 md:h-34"
      >
        <img
          src="images/StallaHRLogo-noBG.png"
          alt="Stella HR Logo"
          className="h-full object-contain"
        />
      </a>

      {/* Language Switcher */}
      <div className="absolute top-6 left-6 z-50">
        <div className="relative flex items-center gap-1 rounded-full border border-white/30 bg-black/30 p-1.5 shadow-lg backdrop-blur-md">
          {/* Sliding Active Background */}
          <span
            className={`absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out ${
              currentLanguage === "it" ? "translate-x-full" : "translate-x-0"
            }`}
          />

          <button
            type="button"
            onClick={() => i18n.changeLanguage("en")}
            aria-label="Switch to English"
            aria-pressed={currentLanguage === "en"}
            className={`relative z-10 flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-300 cursor-pointer ${
              currentLanguage === "en"
                ? "text-gray-900"
                : "text-white hover:text-white/80"
            }`}
          >
            <img
              src="flags/gb.png"
              alt="English"
              className="h-4 w-6 rounded-sm object-cover"
            />
            EN
          </button>

          <button
            type="button"
            onClick={() => i18n.changeLanguage("it")}
            aria-label="Passa all'italiano"
            aria-pressed={currentLanguage === "it"}
            className={`relative z-10 flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-300 cursor-pointer ${
              currentLanguage === "it"
                ? "text-gray-900"
                : "text-white hover:text-white/80"
            }`}
          >
            <img
              src="flags/it.png"
              alt="Italiano"
              className="h-4 w-6 rounded-sm object-cover"
            />
            IT
          </button>
        </div>
      </div>

      {/* Hamburger Button */}
      <button
        className="absolute top-6 right-8 z-30 flex flex-col items-center justify-center w-10 h-10 focus:outline-none cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={
          menuOpen ? t("navigation.closeMenu") : t("navigation.openMenu")
        }
      >
        <span
          className={`block w-8 h-1 bg-white rounded transition-all duration-300 ${
            menuOpen ? "rotate-45 translate-y-2" : ""
          }`}
        />

        <span
          className={`block w-8 h-1 bg-white rounded my-1 transition-all duration-300 ${
            menuOpen ? "opacity-0" : ""
          }`}
        />

        <span
          className={`block w-8 h-1 bg-white rounded transition-all duration-300 ${
            menuOpen ? "-rotate-45 -translate-y-2" : ""
          }`}
        />
      </button>

      {/* Slide-in Menu */}
      {menuOpen && (
        <div className="fixed top-0 right-0 w-64 h-full bg-white bg-opacity-95 shadow-lg z-40 flex flex-col p-8 animate-slide-in">
          <button
            className="self-end mb-8 text-2xl text-gray-700 hover:text-black focus:outline-none cursor-pointer"
            onClick={() => setMenuOpen(false)}
            aria-label={t("navigation.closeMenu")}
          >
            &times;
          </button>

          <nav className="flex flex-col gap-6 text-lg font-semibold text-gray-800">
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
      )}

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
