"use client"
import { useLanguage } from "@/lib/language-context"

export default function NewsSection() {
  const { t } = useLanguage()

  const news = [
    {
      date: "11/10/2025",
      title: "महाविद्यालय सक्रिय युवा उद्यम कार्यक्रम संपन्न",
    },
    {
      date: "09/10/2025",
      title: "बहुविषय महाविद्यालय में छात्राएं",
    },
    {
      date: "08/10/2025",
      title: "संस्कृति विभाग के सम्मेलन की आयोजन",
    },
  ]

  const notices = [
    {
      date: "23/12/2024",
      title: "परीक्षा परिणाम की विस्तृत सूचना 26 दिसंबर के बीच",
    },
  ]

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Latest News */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-border hover:shadow-lg transition-shadow duration-300">
        <div className="inline-block mb-4">
          <h2 className="text-2xl font-bold text-accent pb-2 border-b-4 border-accent">LATEST NEWS</h2>
        </div>

        <div className="space-y-4 mt-6">
          {news.map((item, i) => (
            <div
              key={i}
              className="border-l-4 border-accent pl-4 py-2 hover:bg-accent/5 transition-colors duration-200 cursor-pointer"
            >
              <div className="text-xs font-semibold text-accent mb-1">{item.date}</div>
              <p className="text-sm text-foreground hover:text-accent transition">• {item.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Latest Notices */}
      <div className="bg-white p-6 rounded-lg shadow-sm border-2 border-primary hover:shadow-lg transition-shadow duration-300">
        <div className="inline-block mb-4">
          <h2 className="text-2xl font-bold text-primary pb-2 border-b-4 border-primary">LATEST NOTICES</h2>
        </div>

        <div className="space-y-4 mt-6">
          {notices.map((item, i) => (
            <div
              key={i}
              className="border-l-4 border-primary pl-4 py-2 hover:bg-primary/5 transition-colors duration-200 cursor-pointer"
            >
              <p className="text-sm text-foreground hover:text-primary transition">• {item.title}</p>
              <div className="text-xs font-semibold text-primary mt-1">{item.date}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll to top button */}
      <button className="w-full bg-accent text-accent-foreground py-2 rounded hover:opacity-90 hover:scale-105 transition-all duration-200 font-medium">
        ↑ Back to Top
      </button>
    </div>
  )
}
