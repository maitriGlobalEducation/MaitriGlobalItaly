import { useTranslation } from "react-i18next";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaYoutube,
  FaInstagram,
  FaLinkedin,
  FaFacebookF,
} from "react-icons/fa";
import { SiTiktok } from "react-icons/si";

const Footer = () => {
  const { t } = useTranslation();

  const socialLinks = [
    {
      name: "YouTube",
      href: "https://www.youtube.com/@MaitriGlobalEducation-Italy",
      icon: FaYoutube,
      hover: "hover:text-red-500",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/maitriglobal/",
      icon: FaInstagram,
      hover: "hover:text-pink-500",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/maitri-global-education",
      icon: FaLinkedin,
      hover: "hover:text-blue-700",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/maitriglobal",
      icon: FaFacebookF,
      hover: "hover:text-blue-600",
    },
    {
      name: "TikTok",
      href: "https://www.tiktok.com/@maitri.global",
      icon: SiTiktok,
      hover: "hover:text-gray-950",
    },
  ];

  const quickLinks = [
    { label: t("footer.links.home"), href: "#" },
    { label: t("footer.links.about"), href: "#about" },
    { label: t("footer.links.services"), href: "#services" },
    {
      label: t("footer.links.application"),
      href: "#eligibility-form",
    },
  ];

  const offices = [
    {
      name: t("footer.offices.dubai"),
      address: (
        <>
          Stella HR
          <br />
          106-A64 White Swan Building
          <br />
          Trade Center (1ST), Dubai, UAE
        </>
      ),
    },
    {
      name: t("footer.offices.italy"),
      address: (
        <>
          Via di Villamagna 98
          <br />
          Florence, Italy 50126
        </>
      ),
    },
  ];

  return (
    <footer className="w-full px-3 pb-4 pt-8 sm:px-5 sm:pt-10">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md md:rounded-3xl">
        {/* Top Accent */}
        <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-sky-400 to-blue-600" />

        {/* Main Footer */}
        <div className="p-5 sm:p-7 lg:p-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-[1.1fr_1.25fr_1.35fr_0.8fr] lg:gap-10">
            {/* Logo & Branding */}
            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <img
                src="images/StellaHRnewLogo-noBG.png"
                alt={t("footer.logoAlt")}
                className="h-24 w-36 object-contain sm:h-28 sm:w-40 lg:h-32 lg:w-44"
              />

              <p className="mt-3 max-w-xs text-xs leading-6 text-gray-500 sm:text-sm sm:leading-relaxed">
                {t("footer.description")}
              </p>
            </div>

            {/* Offices */}
            <div>
              <h3 className="mb-5 text-base font-bold text-gray-900 sm:text-lg">
                {t("footer.headOffices")}
              </h3>

              <div className="space-y-6">
                {offices.map((office) => (
                  <div key={office.name}>
                    <h4 className="mb-2 text-sm font-semibold text-gray-900">
                      {office.name}
                    </h4>

                    <div className="flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <FaMapMarkerAlt className="text-sm" />
                      </span>

                      <p className="pt-1 text-xs leading-6 text-gray-600 sm:text-sm">
                        {office.address}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-5 text-base font-bold text-gray-900 sm:text-lg">
                {t("footer.contactHeading")}
              </h3>

              <div className="space-y-4">
                <a
                  href="mailto:hr@maitriglobaleducation.com"
                  className="group flex items-start gap-3 text-xs text-gray-600 transition-colors hover:text-blue-700 sm:text-sm"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
                    <FaEnvelope className="text-sm" />
                  </span>

                  <span className="break-all pt-1.5 leading-5">
                    hr@maitriglobaleducation.com
                  </span>
                </a>

                <a
                  href="tel:+971585886690"
                  className="group flex items-start gap-3 text-xs text-gray-600 transition-colors hover:text-blue-700 sm:text-sm"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
                    <FaPhoneAlt className="text-sm" />
                  </span>

                  <span className="pt-1.5 leading-5">
                    {t("footer.contacts.uae")}: +971 58 588 6690
                  </span>
                </a>

                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <FaPhoneAlt className="text-sm" />
                  </span>

                  <div className="flex min-w-0 flex-col gap-2 pt-1 text-xs text-gray-600 sm:text-sm">
                    <span className="font-semibold text-gray-800">
                      {t("footer.contacts.italy")}
                    </span>

                    <a
                      href="tel:+393318476757"
                      className="leading-5 transition-colors hover:text-blue-700"
                    >
                      Abraham: +39 331 847 6757
                    </a>

                    <a
                      href="tel:+393512809502"
                      className="leading-5 transition-colors hover:text-blue-700"
                    >
                      George: +39 351 280 9502
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links & Socials */}
            <div className="flex flex-col items-start">
              <h3 className="mb-5 text-base font-bold text-gray-900 sm:text-lg">
                {t("footer.quickLinks")}
              </h3>

              <ul className="space-y-3 text-xs text-gray-600 sm:text-sm">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex items-center transition-all duration-200 hover:translate-x-1 hover:text-blue-700"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Social Links */}
              <div className="mt-7 w-full">
                <h4 className="mb-3 text-sm font-semibold text-gray-900">
                  {t("footer.followUs")}
                </h4>

                <div className="flex flex-wrap items-center gap-2.5">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        aria-label={social.name}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-gray-600 transition-all duration-200 hover:-translate-y-1 hover:border-gray-300 hover:bg-white hover:shadow-sm ${social.hover}`}
                      >
                        <Icon size={16} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-center gap-2 border-t border-gray-100 bg-gray-50 px-4 py-4 sm:flex-row sm:justify-between sm:px-8">
          <p className="text-center text-xs leading-relaxed text-gray-500 sm:text-sm">
            © {new Date().getFullYear()} Stella HR {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
