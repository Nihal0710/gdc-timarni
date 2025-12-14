"use client"
import Header from "@/components/header"
import Navigation from "@/components/navigation"
import AboutSection from "@/components/about-section"
import NewsSection from "@/components/news-section"
import ActivitiesSection from "@/components/activities-section"
import InfiniteGallery from "@/components/infinite-gallery"
import CoursesSection from "@/components/courses-section"
import StudentCorner from "@/components/student-corner"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Navigation />
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <AboutSection />
          <NewsSection />
        </div>
      </main>
      <ActivitiesSection />
      <InfiniteGallery />
      <CoursesSection />
      <StudentCorner />
      <Footer />
    </div>
  )
}
