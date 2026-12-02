import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { useTranslation } from "react-i18next";
import {
  FaRegClock,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaHandsHelping,
  FaLanguage,
} from "react-icons/fa";

const WhyChooseUs = () => {
  const { t } = useTranslation();

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const stats = [
    {
      label: t("whyChooseUs.stats.satisfaction"),
      value: 99,
      suffix: "%",
      icon: FaRegClock,
      bg: "bg-orange-50",
      color: "text-orange-500",
      showCount: true,
    },
    {
      label: t("whyChooseUs.stats.experience"),
      value: 15,
      suffix: "+",
      icon: FaCalendarAlt,
      bg: "bg-purple-50",
      color: "text-purple-500",
      showCount: true,
    },
    {
      label: t("whyChooseUs.stats.location"),
      icon: FaMapMarkerAlt,
      bg: "bg-green-50",
      color: "text-green-500",
      showCount: false,
    },
    {
      label: t("whyChooseUs.stats.support"),
      icon: FaHandsHelping,
      bg: "bg-blue-50",
      color: "text-blue-500",
      showCount: false,
    },
    {
      label: t("whyChooseUs.stats.language"),
      icon: FaLanguage,
      bg: "bg-teal-50",
      color: "text-teal-500",
      showCount: false,
    },
  ];

  const benefits = t("whyChooseUs.benefits", {
    returnObjects: true,
  });

  return (
    <section
      id="why-choose-us"
      ref={ref}
      className="w-full bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-2 lg:gap-14">
          {/* Left Side */}
          <div data-aos="fade-right" className="w-full">
            {/* Heading */}
            <div className="mb-5 sm:mb-7">
              <h2 className="text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
                {t("whyChooseUs.title")}
              </h2>

              <div className="mt-3 h-1 w-14 rounded-full bg-blue-500" />
            </div>

            {/* Benefits */}
            <ul className="mb-7 space-y-3 sm:mb-8 sm:space-y-3.5">
              {Array.isArray(benefits) &&
                benefits.map((benefit, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-gray-100 bg-slate-50/80 px-3.5 py-3 text-sm leading-relaxed text-gray-700 transition-all duration-300 hover:border-blue-100 hover:bg-blue-50/50 sm:px-4 sm:py-3.5"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500 ring-4 ring-blue-100" />

                    <span>{benefit}</span>
                  </li>
                ))}
            </ul>

            {/* CTA */}
            <a
              href="#eligibility-form"
              className="group inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-blue-900/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg sm:min-h-12 sm:w-auto sm:px-9 sm:text-base"
            >
              {t("whyChooseUs.button")}

              <span className="inline-block rotate-[-45deg] text-lg leading-none transition-transform duration-300 group-hover:rotate-0 sm:text-xl">
                →
              </span>
            </a>
          </div>

          {/* Right Side: Statistics */}
          <div className="grid w-full grid-cols-2 gap-3.5 sm:gap-5 lg:gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              const isLast = index === stats.length - 1;

              return (
                <div
                  key={index}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className={`
                ${isLast ? "col-span-2" : "col-span-1"}
                group relative flex min-h-32 flex-col items-center justify-center
                overflow-hidden rounded-2xl border border-gray-200/80
                ${stat.bg}
                p-4 shadow-sm
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-lg
                sm:min-h-40 sm:rounded-3xl sm:p-6
                lg:min-h-44
              `}
                >
                  {/* Decorative Corner Accent */}
                  <div className="absolute right-0 top-0 h-16 w-16 rounded-bl-full bg-white/30 transition-transform duration-500 group-hover:scale-125 sm:h-20 sm:w-20" />

                  {/* Icon */}
                  <div className="relative mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-110 sm:mb-4 sm:h-14 sm:w-14 sm:rounded-2xl">
                    <Icon size={20} className={`${stat.color} sm:hidden`} />

                    <Icon
                      size={28}
                      className={`${stat.color} hidden sm:block`}
                    />
                  </div>

                  {/* Count */}
                  {stat.showCount && (
                    <div
                      className={`relative mb-1.5 text-2xl font-bold leading-none tracking-tight sm:mb-2 sm:text-4xl lg:text-5xl ${stat.color}`}
                    >
                      {inView && (
                        <CountUp
                          end={stat.value}
                          duration={2}
                          suffix={stat.suffix}
                        />
                      )}
                    </div>
                  )}

                  {/* Label */}
                  <div
                    className={`
                  relative max-w-full text-center font-semibold leading-snug text-gray-800
                  ${
                    stat.showCount
                      ? "text-xs sm:text-base"
                      : "text-sm sm:text-lg"
                  }
                `}
                  >
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
