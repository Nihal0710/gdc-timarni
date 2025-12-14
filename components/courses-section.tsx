"use client"
import { useLanguage } from "@/lib/language-context"
import { GraduationCap, TrendingUp, Microscope } from "lucide-react"

export default function CoursesSection() {
  const { t } = useLanguage()

  const courses = [
    {
      icon: GraduationCap,
      title: t.artsDept,
      description: t.artsDesc,
    },
    {
      icon: TrendingUp,
      title: t.commerceDept,
      description: t.commerceDesc,
    },
    {
      icon: Microscope,
      title: t.scienceDept,
      description: t.scienceDesc,
    },
  ]

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in-up">
          <p className="text-accent font-semibold text-sm mb-2 uppercase tracking-wider">{t.coursesTitle}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-balance">{t.coursesSubtitle}</h2>
          <div className="flex gap-2 justify-center mt-4">
            <div className="w-2 h-1 bg-accent rounded-full animate-pulse"></div>
            <div className="w-8 h-1 bg-accent rounded-full"></div>
            <div className="w-2 h-1 bg-accent rounded-full animate-pulse"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {courses.map((course, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-muted/50 to-muted/20 p-8 rounded-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-accent rounded-lg flex items-center justify-center transform rotate-45 hover:rotate-0 transition-transform duration-300">
                  <course.icon className="text-accent-foreground transform -rotate-45" size={36} />
                </div>
              </div>
              <h3 className="font-bold text-xl text-primary mb-4 text-center">{course.title}</h3>
              <p className="text-sm text-foreground/70 text-center leading-relaxed">{course.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
