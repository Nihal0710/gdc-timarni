"use client"

import { ChevronDown, Menu, X } from "lucide-react"
import { useState } from "react"
import { useLanguage } from "@/lib/language-context"

export default function Navigation() {
  const { t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null)

  const menuItems = [
    { label: t.home, href: "#" },
    {
      label: t.about,
      href: "#",
      submenu: [
        { label: t.principalMessage, href: "#" },
        { label: t.visionMission, href: "#" },
        { label: t.codeOfConduct, href: "#" },
        { label: t.strategicPlan, href: "#" },
        { label: t.organogram, href: "#" },
        { label: t.trail, href: "#" },
        { label: t.trail2, href: "#" },
        { label: t.trail3, href: "#" },
        { label: t.trail4, href: "#" },
        { label: t.demo, href: "#" },
      ],
    },
    {
      label: t.academic,
      href: "#",
      submenu: [
        { label: t.coPo, href: "#" },
        { label: t.allSyllabus, href: "#" },
        { label: t.underGraduate, href: "#" },
        { label: t.postGraduate, href: "#" },
        { label: t.researchPaper, href: "#" },
        { label: t.bookChapter, href: "#" },
        { label: t.workshop, href: "#" },
        { label: t.collegePea, href: "#" },
        { label: t.academicCalendar, href: "#" },
        { label: t.mous, href: "#" },
      ],
    },
    { label: t.courses, href: "#" },
    {
      label: t.staff,
      href: "#",
      submenu: [
        { label: t.teachingStaff, href: "#" },
        { label: t.nonTeachingStaff, href: "#" },
        { label: t.teachersFeedback, href: "#" },
        { label: t.teachersEContent, href: "#" },
      ],
    },
    { label: t.naac, href: "#" },
    { label: t.iqac, href: "#" },
    { label: t.studentSupport, href: "#" },
    { label: t.feedback, href: "#" },
    { label: t.library, href: "#" },
    { label: t.policy, href: "#" },
    { label: t.nirf, href: "#" },
    { label: t.contact, href: "#" },
  ]

  return (
    <nav className="bg-white border-b-2 border-accent/30 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Desktop Menu */}
          <div className="hidden lg:flex flex-wrap gap-1">
            {menuItems.map((item) => (
              <div key={item.label} className="relative group">
                <button className="px-3 py-3 text-sm font-medium text-primary hover:text-accent transition flex items-center gap-1 whitespace-nowrap">
                  {item.label}
                  {item.submenu && <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />}
                </button>

                {item.submenu && (
                  <div className="absolute left-0 mt-0 w-64 bg-white border border-border shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 -translate-y-2 max-h-96 overflow-y-auto">
                    {item.submenu.map((subitem) => (
                      <a
                        key={subitem.label}
                        href={subitem.href}
                        className="block px-4 py-2.5 text-sm text-foreground hover:bg-accent/10 hover:text-accent hover:pl-6 transition-all border-b border-border/30 last:border-b-0"
                      >
                        {subitem.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 text-primary">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border max-h-96 overflow-y-auto">
            {menuItems.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() => setActiveSubmenu(activeSubmenu === item.label ? null : item.label)}
                  className="w-full text-left px-4 py-3 text-sm font-medium text-primary hover:text-accent hover:bg-accent/5 transition flex items-center justify-between"
                >
                  {item.label}
                  {item.submenu && (
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${activeSubmenu === item.label ? "rotate-180" : ""}`}
                    />
                  )}
                </button>
                {item.submenu && activeSubmenu === item.label && (
                  <div className="bg-accent/5 animate-in slide-in-from-top-2">
                    {item.submenu.map((subitem) => (
                      <a
                        key={subitem.label}
                        href={subitem.href}
                        className="block px-8 py-2 text-sm text-foreground hover:text-accent transition"
                      >
                        {subitem.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
