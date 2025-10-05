"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X, Cookie } from "lucide-react"
import Link from "next/link"
import { translations, type Language } from "@/lib/translations"

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)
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

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent")
    if (!consent) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted")
    setIsVisible(false)
  }

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "declined")
    setIsVisible(false)
  }

  if (!isVisible) return null

  const t = translations[language].cookies

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 animate-in slide-in-from-bottom duration-500">
      <div className="max-w-4xl mx-auto bg-card border border-border rounded-2xl shadow-2xl p-6 md:p-8">
        <button
          onClick={handleDecline}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
              <Cookie className="w-6 h-6 text-accent" />
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-2">{t.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{t.description}</p>
            <Link
              href="/cookie-policy"
              className="text-sm text-primary hover:text-primary/80 underline underline-offset-4 transition-colors"
            >
              {t.learnMore}
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <Button
              onClick={handleDecline}
              variant="outline"
              className="rounded-full border-border hover:bg-muted bg-transparent"
            >
              {t.decline}
            </Button>
            <Button onClick={handleAccept} className="rounded-full bg-primary hover:bg-primary/90">
              {t.accept}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
