"use client";

import { Plane, Users, Building2, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import VideoTitle from "./VideoTitle";

const galleryItems = [
  {
    type: "image",
    src: "/images/1 3.png",
    alt: "nursesGallery.gallery.arrivalNurses",
    location: "nursesGallery.gallery.grosseto",
    category: "arrival",
  },
  {
    type: "image",
    src: "/images/2-3.jpeg",
    alt: "nursesGallery.gallery.airportWelcome",
    location: "nursesGallery.gallery.grosseto",
    category: "airport",
  },
  {
    type: "image",
    src: "/images/3-4.jpeg",
    alt: "nursesGallery.gallery.firstMoments",
    location: "nursesGallery.gallery.bibiena",
    category: "arrival",
  },
  {
    type: "video",
    src: "https://res.cloudinary.com/dgayidmn/video/upload/v1793179918/1_12.mp4",
    alt: "nursesGallery.gallery.nurseJourney",
    location: "nursesGallery.gallery.italy",
    category: "nurses",
  },
  {
    type: "image",
    src: "/images/4 (1).png",
    alt: "nursesGallery.gallery.meetingColleagues",
    location: "nursesGallery.gallery.italy",
    category: "nurses",
  },
  {
    type: "video",
    src: "https://res.cloudinary.com/dgayidmn/video/upload/v1793180273/2_11_1.mp4",
    alt: "nursesGallery.gallery.arrivalExperience",
    location: "nursesGallery.gallery.italy",
    category: "airport",
  },
  {
    type: "image",
    src: "/images/5.png",
    alt: "nursesGallery.gallery.everydayLife",
    location: "nursesGallery.gallery.italy",
    category: "life",
  },
  {
    type: "video",
    src: "https://res.cloudinary.com/dgayidmn/video/upload/v1793180640/3_9_1_1.mp4",
    alt: "nursesGallery.gallery.personalExperience",
    location: "nursesGallery.gallery.italy",
    category: "nurses",
  },
  {
    type: "image",
    src: "/images/6.png",
    alt: "nursesGallery.gallery.lifeOutsideWork",
    location: "nursesGallery.gallery.italy",
    category: "life",
  },
  {
    type: "image",
    src: "/images/7.png",
    alt: "nursesGallery.gallery.teamWelcoming",
    location: "nursesGallery.gallery.grosseto",
    category: "arrival",
  },
  {
    type: "image",
    src: "/images/8.png",
    alt: "nursesGallery.gallery.growingCommunity",
    location: "nursesGallery.gallery.community",
    category: "community",
  },
  {
    type: "image",
    src: "/images/9.png",
    alt: "nursesGallery.gallery.dayInItaly",
    location: "nursesGallery.gallery.italy",
    category: "life",
  },
  {
    type: "image",
    src: "/images/10.png",
    alt: "nursesGallery.gallery.friendsAndColleagues",
    location: "nursesGallery.gallery.italy",
    category: "community",
  },
  {
    type: "image",
    src: "/images/11.jpeg",
    alt: "nursesGallery.gallery.newBeginning",
    location: "nursesGallery.gallery.italy",
    category: "life",
  },
  {
    type: "video",
    src: "https://res.cloudinary.com/dgayidmn/video/upload/v1796050954/Bincy_Paul_Interview.mp4",
    alt: "nursesGallery.gallery.sharedExperiences",
    location: "nursesGallery.gallery.italy",
    category: "nurses",
  },
  {
    type: "image",
    src: "/images/Bincy Image.png",
    alt: "nursesGallery.gallery.nursingCommunity",
    location: "nursesGallery.gallery.italy",
    category: "community",
  },
  {
    type: "video",
    src: "https://res.cloudinary.com/dgayidmn/video/upload/v1796050823/Bincy_Arrival.mp4",
    alt: "nursesGallery.gallery.nurseJourney",
    location: "nursesGallery.gallery.italy",
    category: "nurses",
  },
  {
    type: "image",
    src: "/images/Bincy Image 2.png",
    alt: "nursesGallery.gallery.specialMoment",
    location: "nursesGallery.gallery.italy",
    category: "life",
  },
];

const categoryItems = [
  { title: "arrivalStories", description: "arrivalDescription", icon: Plane },
  {
    title: "nursingCommunity",
    description: "communityDescription",
    icon: Users,
  },
  { title: "lifeInItaly", description: "lifeDescription", icon: Building2 },
  { title: "ownWords", description: "ownWordsDescription", icon: Heart },
];

export default function NursesGallery({
  ctaImage = "/images/italy-2.jpg",
  ctaHref = "/contact",
}) {
  const { t } = useTranslation();

  return (
    <section className="w-full bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-7">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-emerald-800">
            {t("nursesGallery.eyebrow")}
          </p>

          <h2 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {t("nursesGallery.title.before")}{" "}
            <span className="text-emerald-800">
              {t("nursesGallery.title.highlight")}
            </span>
          </h2>

          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            {t("nursesGallery.description")}
          </p>
        </div>

        {/* Category cards */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categoryItems.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-200"
            >
              <div className="shrink-0 text-emerald-700">
                <Icon size={30} strokeWidth={2.2} />
              </div>

              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-slate-900">
                  {t(`nursesGallery.categories.${title}`)}
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {t(`nursesGallery.categories.${description}`)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Image */}
        <div className="mb-3 overflow-hidden rounded-2xl">
          <img
            src="/images/12.png"
            alt={t("nursesGallery.featuredImageAlt")}
            fetchPriority="high"
            className="block h-auto max-h-[650px] w-full object-cover object-center"
          />
        </div>

        {/* Collage grid */}
        <div className="columns-2 gap-2.5 sm:columns-3 lg:columns-4">
          {galleryItems.map((item, index) => (
            <article
              key={`${item.src}-${index}`}
              className="mb-2.5 break-inside-avoid overflow-hidden rounded-xl"
            >
              {item.type === "video" ? (
                <VideoTitle src={item.src} alt={t(item.alt)} />
              ) : (
                <img
                  src={item.src}
                  alt={t(item.alt)}
                  loading="lazy"
                  className="block h-auto w-full"
                />
              )}
            </article>
          ))}
        </div>

        {/* Call to action */}
        <div className="relative mt-6 min-h-64 overflow-hidden rounded-2xl bg-emerald-50 sm:min-h-56">
          <img
            src={ctaImage}
            alt={t("nursesGallery.cta.imageAlt")}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/95 via-emerald-950/75 to-transparent" />

          <div className="relative flex min-h-64 flex-col items-start justify-center gap-5 p-6 sm:min-h-56 sm:p-10 lg:max-w-2xl">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-emerald-200">
                {t("nursesGallery.cta.eyebrow")}
              </p>

              <h3 className="max-w-lg text-3xl font-bold leading-tight text-white sm:text-4xl">
                {t("nursesGallery.cta.title")}
              </h3>

              <p className="mt-3 max-w-lg text-sm leading-6 text-white/85 sm:text-base">
                {t("nursesGallery.cta.description")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
