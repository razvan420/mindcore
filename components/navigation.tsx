"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { translations, type Language } from "@/lib/translations"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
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

  const t = translations[language].nav

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <img src="/logo.jpeg" alt="Raluca Diana Tocoian Logo" className="h-12 w-12 object-contain" />
            <span className="text-xl font-serif font-semibold text-foreground">Raluca Diana Tocoian</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.about}
            </Link>
            <Link href="/#therapies" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {t.therapies}
            </Link>
            <Link
              href="/trauma-checklist"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t.traumaChecklist}
            </Link>
            <Link href="/#contact">
              <Button size="sm" className="rounded-full">
                {t.contact}
              </Button>
            </Link>
            <LanguageSwitcher />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <LanguageSwitcher />
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-foreground" aria-label="Toggle menu">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              href="/#about"
              className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t.about}
            </Link>
            <Link
              href="/#therapies"
              className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t.therapies}
            </Link>
            <Link
              href="/trauma-checklist"
              className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {t.traumaChecklist}
            </Link>
            <Link href="/#contact" onClick={() => setIsOpen(false)}>
              <Button size="sm" className="w-full rounded-full">
                {t.contact}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
