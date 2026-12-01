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
    <footer className="w-full px-3 sm:px-5 pt-8 pb-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-2xl md:rounded-3xl shadow-sm overflow-hidden">
          {/* Main Footer */}
          <div className="p-5 sm:p-7 lg:p-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.25fr_1.35fr_0.8fr] gap-8 lg:gap-10">
              {/* Logo & Branding */}
              <div className="flex flex-col items-center sm:items-start">
                <img
                  src="images/StallaHRLogo.jpeg"
                  alt={t("footer.logoAlt")}
                  className="w-40 h-32 sm:w-44 sm:h-36 object-contain"
                />

                <p className="text-sm text-gray-500 text-center sm:text-left leading-relaxed max-w-xs mt-2">
                  {t("footer.description")}
                </p>
              </div>

              {/* Offices */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-5 text-center sm:text-left">
                  {t("footer.headOffices")}
                </h3>

                <div className="space-y-5">
                  {offices.map((office) => (
                    <div key={office.name}>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">
                        {office.name}
                      </h4>

                      <div className="flex items-start gap-2.5">
                        <FaMapMarkerAlt className="text-gray-400 mt-1 shrink-0 text-sm" />

                        <p className="text-sm text-gray-600 leading-relaxed">
                          {office.address}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-5 text-center sm:text-left">
                  {t("footer.contactHeading")}
                </h3>

                <div className="space-y-4">
                  <a
                    href="mailto:hr@maitriglobaleducation.com"
                    className="flex items-start gap-3 text-sm text-gray-600 hover:text-gray-950 transition-colors"
                  >
                    <FaEnvelope className="text-gray-400 mt-1 shrink-0" />

                    <span className="break-all">
                      hr@maitriglobaleducation.com
                    </span>
                  </a>

                  <a
                    href="tel:+971585886690"
                    className="flex items-start gap-3 text-sm text-gray-600 hover:text-gray-950 transition-colors"
                  >
                    <FaPhoneAlt className="text-gray-400 mt-1 shrink-0" />

                    <span>{t("footer.contacts.uae")}: +971 58 588 6690</span>
                  </a>

                  <div className="flex items-start gap-3">
                    <FaPhoneAlt className="text-gray-400 mt-1 shrink-0" />

                    <div className="flex flex-col gap-2 text-sm text-gray-600">
                      <span className="font-semibold text-gray-800">
                        {t("footer.contacts.italy")}
                      </span>

                      <a
                        href="tel:+393318476757"
                        className="hover:text-gray-950 transition-colors"
                      >
                        Abraham: +39 331 847 6757
                      </a>

                      <a
                        href="tel:+393512809502"
                        className="hover:text-gray-950 transition-colors"
                      >
                        George: +39 351 280 9502
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links & Socials */}
              <div className="flex flex-col items-center sm:items-start lg:items-start">
                <h3 className="text-lg font-bold text-gray-900 mb-5">
                  {t("footer.quickLinks")}
                </h3>

                <ul className="space-y-3 text-sm text-gray-600">
                  {quickLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="hover:text-gray-950 hover:translate-x-1 inline-block transition-all duration-200"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">
                    {t("footer.followUs")}
                  </h4>

                  <div className="flex items-center gap-2.5">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;

                      return (
                        <a
                          key={social.name}
                          href={social.href}
                          aria-label={social.name}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 ${social.hover} hover:bg-gray-200 transition-all duration-200 cursor-pointer`}
                        >
                          <Icon size={15} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-100 bg-gray-50/70 px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-2">
            <p className="text-xs sm:text-sm text-gray-500 text-center">
              © {new Date().getFullYear()} Stella HR {t("footer.copyright")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
