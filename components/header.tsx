import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react"
import LanguageSelector from "./language-selector"
import Image from "next/image"

export default function Header() {
  return (
    <div className="bg-primary text-primary-foreground">
      {/* Top Info Bar */}
      <div className="text-primary-foreground text-sm py-2 border-b border-primary-foreground/20">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-xs">
            <a href="tel:+917573230269" className="flex items-center gap-1 hover:opacity-80 transition">
              <MapPin size={14} /> Rahatgaon Road, Timarni
            </a>
            <a href="tel:+917573230269" className="flex items-center gap-1 hover:opacity-80 transition">
              <Phone size={14} /> 07573-230269
            </a>
            <a href="mailto:hgctimarni@mp.nic.in" className="flex items-center gap-1 hover:opacity-80 transition">
              <Mail size={14} /> hgctimarni@mp.nic.in
            </a>
          </div>

          {/* Social Links and Language Selector */}
          <div className="flex items-center gap-4">
            <LanguageSelector />
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: "#" },
                { icon: Twitter, href: "#" },
                { icon: Linkedin, href: "#" },
                { icon: Instagram, href: "#" },
                { icon: Youtube, href: "#" },
              ].map((social, i) => (
                <a key={i} href={social.href} className="hover:opacity-80 transition">
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="w-full h-32 md:h-40 lg:h-48 relative">
          <Image
            src="/images/collegehead1.jpg"
            alt="Govt. Degree College Timarni Header"
            fill
            className="object-contain drop-shadow-lg"
            priority
          />
        </div>
      </div>
    </div>
  )
}
