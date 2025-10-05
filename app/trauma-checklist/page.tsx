"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { TraumaChecklistForm } from "@/components/trauma-checklist-form"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useState } from "react"
import { translations, type Language } from "@/lib/translations"

export default function TraumaChecklistPage() {
  const [language, setLanguage] = useState<Language>("de")

  useEffect(() => {
    const stored = localStorage.getItem("language") as Language
    if (stored && ["ro", "en", "de"].includes(stored)) {
      setLanguage(stored)
    }

    const handleLanguageChange = (e: CustomEvent<Language>) => {
      setLanguage(e.detail)
    }

    window.addEventListener("languageChange", handleLanguageChange as EventListener)
    return () => window.removeEventListener("languageChange", handleLanguageChange as EventListener)
  }, [])

  const t = translations[language].traumaChecklist

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-4">{t.title}</h1>
            <p className="text-lg text-muted-foreground text-balance leading-relaxed">{t.author}</p>
          </div>

          <Card className="mb-8 border-none shadow-sm">
            <CardContent className="p-8">
              <p className="text-muted-foreground leading-relaxed mb-4">{t.intro1}</p>
              <p className="text-muted-foreground leading-relaxed">{t.intro2}</p>
            </CardContent>
          </Card>

          <TraumaChecklistForm />
        </div>
      </section>

      <Footer />
    </div>
  )
}
