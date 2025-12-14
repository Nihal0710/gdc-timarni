"use client"
import { useLanguage } from "@/lib/language-context"
import Image from "next/image"

export default function ActivitiesSection() {
  const { t } = useLanguage()

  const activities = [
    {
      name: t.ncc,
      image: "/ncc-logo.jpg",
    },
    {
      name: t.nss,
      image: "/nss-logo.jpg",
    },
    {
      name: t.ecoClub,
      image: "/eco-club-logo.jpg",
    },
    {
      name: t.botanical,
      image: "/botanical-garden.jpg",
    },
    {
      name: t.careerSports,
      image: "/career-sports.jpg",
    },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in-up">
          <p className="text-accent font-semibold text-sm mb-2 uppercase tracking-wider">{t.activitiesTitle}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-balance">{t.activitiesSubtitle}</h2>
          <div className="flex gap-2 justify-center mt-4">
            <div className="w-2 h-1 bg-accent rounded-full animate-pulse"></div>
            <div className="w-8 h-1 bg-accent rounded-full"></div>
            <div className="w-2 h-1 bg-accent rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Activities Grid using the provided image as reference */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          {activities.map((activity, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 w-40 text-center animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="relative w-24 h-24 mx-auto mb-4">
                <Image src={activity.image || "/placeholder.svg"} alt={activity.name} fill className="object-contain" />
              </div>
              <h3 className="font-semibold text-sm text-primary">{activity.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
