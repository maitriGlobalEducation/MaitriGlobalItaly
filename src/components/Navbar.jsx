import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Menu, X, ChevronRight } from "lucide-react";

const Navbar = ({ menuItems }) => {
  const { t, i18n } = useTranslation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const currentLanguage = (
    i18n.resolvedLanguage ||
    i18n.language ||
    "en"
  ).split("-")[0];

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    // setMenuOpen(false);
  };

  // Prevent background scrolling while mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // Close mobile menu using Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (!isMounted) return null;

  return createPortal(
    <>
      {/* Main Navbar */}
      <header className="fixed inset-x-0 top-0 z-[10000] w-full border-b border-gray-200 bg-white shadow-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
          {/* Logo */}
          <a
            href="#"
            aria-label="Stella HR Home"
            onClick={() => setMenuOpen(false)}
            className="flex shrink-0 items-center"
          >
            <img
              src="images/StellaHRnewLogo-noBG.png"
              alt="Stella HR Logo"
              className="h-12 w-32 object-contain sm:h-14 sm:w-36 lg:h-20 lg:w-44"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm font-semibold text-gray-700 transition-colors duration-200 hover:text-blue-600 xl:text-base"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Language Switcher */}

          <div className="relative hidden w-[140px] items-center rounded-full border border-gray-300 bg-gray-200 p-1 lg:flex">
            {/* Sliding Highlight */}
            <span
              className={`absolute bottom-1 top-1 w-[calc(50%-4px)] rounded-full bg-slate-800 shadow-md transition-transform duration-300 ease-in-out ${
                currentLanguage === "it" ? "translate-x-full" : "translate-x-0"
              }`}
            />

            <button
              type="button"
              onClick={() => changeLanguage("en")}
              aria-label="Switch to English"
              aria-pressed={currentLanguage === "en"}
              className={`relative z-10 flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-2 py-2 text-sm font-bold transition-colors duration-300 ${
                currentLanguage === "en"
                  ? "text-white"
                  : "text-gray-700 hover:text-gray-950"
              }`}
            >
              <img
                src="flags/gb.png"
                alt=""
                className="h-4 w-5 shrink-0 rounded-sm object-cover"
              />
              EN
            </button>

            <button
              type="button"
              onClick={() => changeLanguage("it")}
              aria-label="Passa all'italiano"
              aria-pressed={currentLanguage === "it"}
              className={`relative z-10 flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-2 py-2 text-sm font-bold transition-colors duration-300 ${
                currentLanguage === "it"
                  ? "text-white"
                  : "text-gray-700 hover:text-gray-950"
              }`}
            >
              <img
                src="flags/it.png"
                alt=""
                className="h-4 w-5 shrink-0 rounded-sm object-cover"
              />
              IT
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? t("navigation.closeMenu") : t("navigation.openMenu")
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-800 transition-colors hover:bg-gray-100 lg:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        className={`fixed inset-0 z-[9999] transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible bg-black/40 opacity-100"
            : "invisible pointer-events-none bg-black/0 opacity-0"
        }`}
        onClick={() => setMenuOpen(false)}
      >
        {/* Side Panel */}
        <aside
          id="mobile-navigation"
          aria-hidden={!menuOpen}
          className={`absolute right-0 top-0 flex h-dvh w-[min(85%,360px)] flex-col bg-white px-6 pb-8 pt-24 shadow-2xl transition-transform duration-300 ease-out sm:px-8 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Menu Heading */}
          <div className="mb-7 border-b border-gray-100 pb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              Stella HR
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between rounded-xl px-3 py-3.5 text-sm font-semibold text-gray-700 transition-all duration-200 hover:bg-gray-50 hover:text-blue-600 sm:text-base"
              >
                {item.label}

                <ChevronRight
                  size={18}
                  className="text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600"
                />
              </a>
            ))}
          </nav>

          <div className="flex-1" />

          {/* Mobile Language Switcher */}

          <div className="border-t border-gray-200 pt-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-gray-500">
              Language / Lingua
            </p>

            <div className="relative grid grid-cols-2 rounded-full border border-gray-300 bg-gray-200 p-1 shadow-inner">
              {/* Sliding Highlight */}
              <span
                className={`absolute bottom-1 top-1 w-[calc(50%-4px)] rounded-full bg-slate-800 shadow-md transition-transform duration-300 ease-in-out ${
                  currentLanguage === "it"
                    ? "translate-x-full"
                    : "translate-x-0"
                }`}
              />

              {/* English */}
              <button
                type="button"
                onClick={() => changeLanguage("en")}
                aria-label="Switch to English"
                aria-pressed={currentLanguage === "en"}
                className={`relative z-10 flex cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-3 text-sm font-bold transition-colors duration-300 ${
                  currentLanguage === "en"
                    ? "text-white"
                    : "text-gray-700 hover:text-gray-950"
                }`}
              >
                <img
                  src="flags/gb.png"
                  alt=""
                  className="h-4 w-6 shrink-0 rounded-sm object-cover"
                />
                English
              </button>

              {/* Italian */}
              <button
                type="button"
                onClick={() => changeLanguage("it")}
                aria-label="Passa all'italiano"
                aria-pressed={currentLanguage === "it"}
                className={`relative z-10 flex cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-3 text-sm font-bold transition-colors duration-300 ${
                  currentLanguage === "it"
                    ? "text-white"
                    : "text-gray-700 hover:text-gray-950"
                }`}
              >
                <img
                  src="flags/it.png"
                  alt=""
                  className="h-4 w-6 shrink-0 rounded-sm object-cover"
                />
                Italiano
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>,
    document.body,
  );
};

export default Navbar;
