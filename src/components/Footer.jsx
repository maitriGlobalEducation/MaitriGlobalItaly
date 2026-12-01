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
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm md:rounded-3xl">
          {/* Main Footer */}
          <div className="p-5 sm:p-7 lg:p-10">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-[1.1fr_1.25fr_1.35fr_0.8fr] lg:gap-10">
              {/* Logo & Branding */}
              <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
                <img
                  src="images/StallaHRLogo.jpeg"
                  alt={t("footer.logoAlt")}
                  className="h-24 w-36 object-contain sm:h-28 sm:w-40 lg:h-32 lg:w-44"
                />

                <p className="mt-3 max-w-xs text-xs leading-6 text-gray-500 sm:text-sm sm:leading-relaxed">
                  {t("footer.description")}
                </p>
              </div>

              {/* Offices */}
              <div>
                <h3 className="mb-4 text-base font-bold text-gray-900 sm:mb-5 sm:text-lg">
                  {t("footer.headOffices")}
                </h3>

                <div className="space-y-5 sm:space-y-6">
                  {offices.map((office) => (
                    <div key={office.name}>
                      <h4 className="mb-2 text-sm font-semibold text-gray-900 sm:text-base">
                        {office.name}
                      </h4>

                      <div className="flex items-start gap-2.5">
                        <FaMapMarkerAlt className="mt-1 shrink-0 text-sm text-gray-400 sm:text-base" />

                        <p className="text-xs leading-6 text-gray-600 sm:text-sm sm:leading-relaxed">
                          {office.address}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div>
                <h3 className="mb-4 text-base font-bold text-gray-900 sm:mb-5 sm:text-lg">
                  {t("footer.contactHeading")}
                </h3>

                <div className="space-y-4">
                  <a
                    href="mailto:hr@maitriglobaleducation.com"
                    className="flex items-start gap-2.5 text-xs text-gray-600 transition-colors hover:text-gray-950 sm:gap-3 sm:text-sm"
                  >
                    <FaEnvelope className="mt-0.5 shrink-0 text-sm text-gray-400 sm:text-base" />

                    <span className="break-all leading-5">
                      hr@maitriglobaleducation.com
                    </span>
                  </a>

                  <a
                    href="tel:+971585886690"
                    className="flex items-start gap-2.5 text-xs text-gray-600 transition-colors hover:text-gray-950 sm:gap-3 sm:text-sm"
                  >
                    <FaPhoneAlt className="mt-0.5 shrink-0 text-sm text-gray-400 sm:text-base" />

                    <span className="leading-5">
                      {t("footer.contacts.uae")}: +971 58 588 6690
                    </span>
                  </a>

                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <FaPhoneAlt className="mt-0.5 shrink-0 text-sm text-gray-400 sm:text-base" />

                    <div className="flex min-w-0 flex-col gap-2 text-xs text-gray-600 sm:text-sm">
                      <span className="font-semibold text-gray-800">
                        {t("footer.contacts.italy")}
                      </span>

                      <a
                        href="tel:+393318476757"
                        className="leading-5 transition-colors hover:text-gray-950"
                      >
                        Abraham: +39 331 847 6757
                      </a>

                      <a
                        href="tel:+393512809502"
                        className="leading-5 transition-colors hover:text-gray-950"
                      >
                        George: +39 351 280 9502
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links & Socials */}
              <div className="flex flex-col items-start">
                <h3 className="mb-4 text-base font-bold text-gray-900 sm:mb-5 sm:text-lg">
                  {t("footer.quickLinks")}
                </h3>

                <ul className="space-y-3 text-xs text-gray-600 sm:text-sm">
                  {quickLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-gray-950"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>

                {/* Social Links */}
                <div className="mt-6 w-full sm:mt-7">
                  <h4 className="mb-3 text-sm font-semibold text-gray-900 sm:text-base">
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
                          className={`flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-all duration-200 hover:bg-gray-200 ${social.hover}`}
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
          <div className="flex flex-col items-center justify-center gap-2 border-t border-gray-100 bg-gray-50/70 px-4 py-4 sm:flex-row sm:justify-between sm:px-8">
            <p className="text-center text-xs leading-relaxed text-gray-500 sm:text-sm">
              © {new Date().getFullYear()} Stella HR {t("footer.copyright")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
