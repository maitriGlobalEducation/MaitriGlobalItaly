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
      aos: "fade-up",
    },
    {
      label: t("whyChooseUs.stats.experience"),
      value: 15,
      suffix: "+",
      icon: FaCalendarAlt,
      bg: "bg-purple-50",
      color: "text-purple-500",
      showCount: true,
      aos: "fade-up",
    },
    {
      label: t("whyChooseUs.stats.location"),
      icon: FaMapMarkerAlt,
      bg: "bg-green-50",
      color: "text-green-400",
      showCount: false,
      aos: "fade-up",
    },
    {
      label: t("whyChooseUs.stats.support"),
      icon: FaHandsHelping,
      bg: "bg-blue-50",
      color: "text-blue-400",
      showCount: false,
      aos: "fade-up",
    },
    {
      label: t("whyChooseUs.stats.language"),
      icon: FaLanguage,
      bg: "bg-teal-50",
      color: "text-teal-400",
      showCount: false,
      aos: "fade-up",
    },
  ];

  const benefits = t("whyChooseUs.benefits", {
    returnObjects: true,
  });

  return (
    <section
      className="w-full py-8 md:py-12 bg-white flex flex-col items-center"
      id="why-choose-us"
      ref={ref}
      data-aos="fade-up"
    >
      <div className="max-w-7xl w-full mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <div data-aos="fade-right">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            {t("whyChooseUs.title")}
          </h2>

          <ul className="list-disc list-outside pl-6 space-y-2 text-base text-gray-800 mb-8">
            {benefits.map((benefit, index) => (
              <li key={index}>{benefit}</li>
            ))}
          </ul>

          <a
            href="#eligibility-form"
            className="mt-2 px-2 py-3 bg-blue-400 hover:bg-blue-500 text-white font-semibold rounded-full flex w-45 justify-center items-center gap-2 transition group"
          >
            {t("whyChooseUs.button")}
            <span className="inline-block transition-transform duration-300 rotate-[-45deg] group-hover:rotate-0">
              →
            </span>
          </a>
        </div>

        {/* Right Side */}
        <div className="grid grid-cols-2 gap-6">
          {/* Top Row */}
          {stats.slice(0, 2).map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={index}
                className={`col-span-1 row-span-1 flex flex-col items-center justify-center rounded-2xl ${stat.bg} p-6 shadow-sm`}
                data-aos={stat.aos}
              >
                <div className="mb-2">
                  <Icon size={32} className={stat.color} />
                </div>

                <div className={`text-4xl font-bold ${stat.color}`}>
                  {inView && (
                    <CountUp
                      end={stat.value}
                      duration={2}
                      suffix={stat.suffix}
                    />
                  )}
                </div>

                <div className="text-base font-semibold text-gray-800 text-center mt-1">
                  {stat.label}
                </div>
              </div>
            );
          })}

          {/* Bottom Row */}
          {stats.slice(2, 4).map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={index + 2}
                className={`col-span-1 row-span-1 flex flex-col items-center justify-center rounded-2xl ${stat.bg} p-6 shadow-sm`}
                data-aos={stat.aos}
              >
                <div className="mb-2">
                  <Icon size={32} className={stat.color} />
                </div>

                <div
                  className={`text-lg font-semibold ${stat.color} text-center mt-1`}
                >
                  {stat.label}
                </div>
              </div>
            );
          })}

          {/* Language Support */}
          {(() => {
            const stat = stats[4];
            const Icon = stat.icon;

            return (
              <div
                className={`col-span-2 flex flex-col items-center justify-center rounded-2xl ${stat.bg} p-6 shadow-sm mt-2`}
                data-aos={stat.aos}
              >
                <div className="mb-2">
                  <Icon size={32} className={stat.color} />
                </div>

                <div
                  className={`text-lg font-semibold ${stat.color} text-center mt-1`}
                >
                  {stat.label}
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
