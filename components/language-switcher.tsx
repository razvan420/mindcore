"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Languages } from "lucide-react"
import type { Language } from "@/lib/translations"

export function LanguageSwitcher() {
  const [language, setLanguage] = useState<Language>("de")
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("language") as Language
    if (stored && ["ro", "en", "de"].includes(stored)) {
      setLanguage(stored)
      document.documentElement.lang = stored
    }
  }, [])

  const changeLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
    document.documentElement.lang = lang
    window.dispatchEvent(new CustomEvent("languageChange", { detail: lang }))
    setIsOpen(false)
  }

  const languages = [
    { code: "ro" as Language, label: "RO", name: "Română" },
    { code: "en" as Language, label: "EN", name: "English" },
    { code: "de" as Language, label: "DE", name: "Deutsch" },
  ]

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="gap-2 rounded-full"
        aria-label="Change language"
      >
        <Languages className="w-4 h-4" />
        <span className="font-medium">{language.toUpperCase()}</span>
      </Button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-40 bg-background border border-border rounded-lg shadow-lg z-50 overflow-hidden">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`w-full px-4 py-2 text-left text-sm hover:bg-muted transition-colors ${
                  language === lang.code ? "bg-muted font-medium" : ""
                }`}
              >
                <span className="font-medium">{lang.label}</span> - {lang.name}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
