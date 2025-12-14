"use client"
import { BookOpen, Globe, Home, Book } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function StudentCorner() {
  const { t } = useLanguage()

  return (
    <section className="bg-background border-t-4 border-primary py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in-up">
          <p className="text-accent font-semibold text-sm mb-2 uppercase tracking-wider">{t.studentCorner}</p>
          <h2 className="text-4xl font-bold text-primary text-balance">Students Useful Information Links</h2>
          <div className="flex gap-2 justify-center mt-4">
            <div className="w-2 h-1 bg-accent rounded-full animate-pulse"></div>
            <div className="w-8 h-1 bg-accent rounded-full"></div>
            <div className="w-2 h-1 bg-accent rounded-full animate-pulse"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Student Support */}
          <div className="text-center animate-fade-in-up hover:-translate-y-2 transition-transform duration-300">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-accent/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors duration-300">
                <BookOpen className="text-accent" size={40} />
              </div>
            </div>
            <h3 className="font-bold text-lg text-primary mb-4">Student Support</h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  Result
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  Exam Time Table
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  Online Services
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  Syllabus
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  Virtual Class Lecture
                </a>
              </li>
            </ul>
          </div>

          {/* Student Important Link */}
          <div
            className="text-center animate-fade-in-up hover:-translate-y-2 transition-transform duration-300"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-accent/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors duration-300">
                <Globe className="text-accent" size={40} />
              </div>
            </div>
            <h3 className="font-bold text-lg text-primary mb-4">Student Important Link</h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  ABC Registration Link
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  DigiLocker
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  Swayam Portal
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  E-Prayas Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Curriculum Activities */}
          <div
            className="text-center animate-fade-in-up hover:-translate-y-2 transition-transform duration-300"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-accent/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors duration-300">
                <Home className="text-accent" size={40} />
              </div>
            </div>
            <h3 className="font-bold text-lg text-primary mb-4">Curriculum Activities</h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  NCC
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  NSS
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  Red Cross
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  Internship/Projects
                </a>
              </li>
            </ul>
          </div>

          {/* Library */}
          <div
            className="text-center animate-fade-in-up hover:-translate-y-2 transition-transform duration-300"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 bg-accent/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors duration-300">
                <Book className="text-accent" size={40} />
              </div>
            </div>
            <h3 className="font-bold text-lg text-primary mb-4">Library</h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  National Digital Library(NDL)
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  e-PG Pathshala
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  Free E-Magazine
                </a>
              </li>
              <li>
                <a href="#" className="text-accent hover:underline hover:text-primary transition">
                  Shodh Ganga
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
