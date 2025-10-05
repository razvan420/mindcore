"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { translations, type Language } from "@/lib/translations"

export function Footer() {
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

  const t = translations[language]

  return (
    <footer className="bg-muted/30 border-t border-border mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpeg" alt="Raluca Diana Tocoian Logo" className="h-12 w-12 object-contain" />
              <h3 className="font-serif text-lg font-semibold">Raluca Diana Tocoian</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{t.footer.tagline}</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.nav.about}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#about" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/#therapies" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t.nav.therapies}
                </Link>
              </li>
              <li>
                <Link
                  href="/trauma-checklist"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {t.nav.traumaChecklist}
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="text-muted-foreground hover:text-foreground transition-colors">
                  {t.footer.cookiePolicy}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.nav.contact}</h4>
            <p className="text-sm text-muted-foreground">{t.contact.subtitle}</p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} Raluca Diana Tocoian. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
