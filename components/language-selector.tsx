"use client"
import { useLanguage } from "@/lib/language-context"
import { Globe } from "lucide-react"

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-2 bg-white/10 rounded-md px-3 py-1">
      <Globe size={16} className="text-primary-foreground" />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as "en" | "hi")}
        className="bg-transparent text-primary-foreground text-sm border-none outline-none cursor-pointer"
      >
        <option value="en" className="text-primary bg-white">
          English
        </option>
        <option value="hi" className="text-primary bg-white">
          हिन्दी
        </option>
      </select>
    </div>
  )
}
