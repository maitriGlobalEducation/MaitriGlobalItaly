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
      className="w-full bg-white py-10 sm:py-16 lg:py-20"
    >
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Side */}
          <div data-aos="fade-right" className="w-full">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-4 sm:mb-7">
              {t("whyChooseUs.title")}
            </h2>

            <ul className="list-disc list-outside pl-5 sm:pl-6 space-y-2.5 sm:space-y-3 text-sm sm:text-lg text-gray-700 leading-relaxed mb-6 sm:mb-9">
              {Array.isArray(benefits) &&
                benefits.map((benefit, index) => (
                  <li key={index} className="pl-1">
                    {benefit}
                  </li>
                ))}
            </ul>

            <a
              href="#eligibility-form"
              className="group inline-flex items-center justify-center gap-3 w-full sm:w-auto min-h-11 sm:min-h-12 px-7 sm:px-9 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm sm:text-base rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              {t("whyChooseUs.button")}

              <span className="inline-block text-lg sm:text-xl leading-none transition-transform duration-300 rotate-[-45deg] group-hover:rotate-0">
                →
              </span>
            </a>
          </div>

          {/* Right Side: Statistics */}
          <div className="w-full grid grid-cols-2 gap-3 sm:gap-5 lg:gap-6">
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
                    flex flex-col items-center justify-center
                    min-h-32 sm:min-h-40 lg:min-h-44
                    rounded-xl sm:rounded-3xl
                    ${stat.bg}
                    border border-gray-100
                    p-3 sm:p-6
                    shadow-sm
                    hover:shadow-md hover:-translate-y-1
                    transition-all duration-300
                  `}
                >
                  <div className="flex items-center justify-center w-9 h-9 sm:w-14 sm:h-14 rounded-full bg-white/80 mb-2 sm:mb-4">
                    <Icon size={19} className={`${stat.color} sm:hidden`} />
                    <Icon
                      size={28}
                      className={`${stat.color} hidden sm:block`}
                    />
                  </div>

                  {stat.showCount && (
                    <div
                      className={`text-2xl sm:text-4xl lg:text-5xl font-bold ${stat.color} leading-none mb-1.5 sm:mb-2`}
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

                  <div
                    className={`
                      font-semibold text-gray-800 text-center leading-snug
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
