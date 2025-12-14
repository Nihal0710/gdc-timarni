"use client"
import { useLanguage } from "@/lib/language-context"
import Image from "next/image"

const galleryImages = [
  { src: "/images/event-07.jpeg", alt: "Sports Event - Wrestling Competition" },
  { src: "/images/news6.jpeg", alt: "Cultural Performance - Traditional Dance" },
  { src: "/images/news7.jpeg", alt: "Student Seminar - Workshop Session" },
  { src: "/images/event-05.jpeg", alt: "Classroom Teaching Session" },
  { src: "/images/news10.jpeg", alt: "Youth Festival Event" },
  { src: "/images/event-08.jpeg", alt: "Interactive Classroom Session" },
  { src: "/images/news11.jpeg", alt: "District Level Youth Festival" },
]

export default function InfiniteGallery() {
  const { t } = useLanguage()

  return (
    <section className="py-16 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <p className="text-sm font-semibold text-accent uppercase tracking-wider text-center mb-2">
          {t.gallerySubtitle}
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-4">{t.galleryTitle}</h2>
      </div>

      {/* Infinite scroll container */}
      <div className="relative">
        <div className="flex animate-scroll">
          {/* First set of images */}
          {galleryImages.map((image, index) => (
            <div
              key={`first-${index}`}
              className="flex-shrink-0 w-80 h-64 mx-4 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                width={320}
                height={256}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {galleryImages.map((image, index) => (
            <div
              key={`second-${index}`}
              className="flex-shrink-0 w-80 h-64 mx-4 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                width={320}
                height={256}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
