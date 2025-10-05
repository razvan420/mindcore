"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Brain, Users, Sparkles, ArrowRight } from "lucide-react"
import Link from "next/link"
import { ContactForm } from "@/components/contact-form"
import { useEffect, useState } from "react"
import { translations, type Language } from "@/lib/translations"

export default function HomePage() {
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
    <>
      <div className="flowing-pattern" />

      <div className="min-h-screen relative z-10">
        <Navigation />

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
          <div className="container mx-auto max-w-4xl text-center">
            <div className="mb-8 flex justify-center">
              <img src="/logo.jpeg" alt="Mind Cores Logo" className="h-32 w-32 object-contain" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-balance mb-6">{t.hero.title}</h1>
            <p className="text-lg sm:text-xl text-muted-foreground text-balance mb-8 leading-relaxed">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="#contact">
                <Button size="lg" className="rounded-full shadow-lg hover:shadow-xl transition-shadow">
                  {t.hero.bookAppointment}
                </Button>
              </Link>
              <Link href="/trauma-checklist">
                <Button size="lg" variant="outline" className="rounded-full bg-transparent border-2">
                  {t.hero.traumaChecklist}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-secondary/5 to-transparent"
        >
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">{t.about.title}</h2>
              <p className="text-lg text-muted-foreground text-balance">{t.about.subtitle}</p>
            </div>

            <Card className="border-2 border-primary/10 shadow-md">
              <CardContent className="p-8">
                <p className="text-muted-foreground leading-relaxed mb-4">{t.about.description1}</p>
                <p className="text-muted-foreground leading-relaxed">{t.about.description2}</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Therapies Section */}
        <section id="therapies" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">{t.therapies.title}</h2>
              <p className="text-lg text-muted-foreground text-balance">{t.therapies.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link href="/therapies/identity-trauma">
                <Card className="h-full hover:shadow-lg hover:border-primary/30 transition-all cursor-pointer border-2">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Brain className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{t.therapies.identityTrauma.title}</CardTitle>
                    <CardDescription>{t.therapies.identityTrauma.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-primary font-medium">
                      {t.therapies.learnMore} <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/therapies/love-trauma">
                <Card className="h-full hover:shadow-lg hover:border-primary/30 transition-all cursor-pointer border-2">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Heart className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{t.therapies.loveTrauma.title}</CardTitle>
                    <CardDescription>{t.therapies.loveTrauma.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-primary font-medium">
                      {t.therapies.learnMore} <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/therapies/sexuality-trauma">
                <Card className="h-full hover:shadow-lg hover:border-primary/30 transition-all cursor-pointer border-2">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Sparkles className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{t.therapies.sexualityTrauma.title}</CardTitle>
                    <CardDescription>{t.therapies.sexualityTrauma.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-primary font-medium">
                      {t.therapies.learnMore} <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/therapies/perpetration-trauma">
                <Card className="h-full hover:shadow-lg hover:border-primary/30 transition-all cursor-pointer border-2">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{t.therapies.perpetrationTrauma.title}</CardTitle>
                    <CardDescription>{t.therapies.perpetrationTrauma.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-primary font-medium">
                      {t.therapies.learnMore} <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/therapies/loss-trauma">
                <Card className="h-full hover:shadow-lg hover:border-primary/30 transition-all cursor-pointer border-2">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Heart className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{t.therapies.lossTrauma.title}</CardTitle>
                    <CardDescription>{t.therapies.lossTrauma.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-primary font-medium">
                      {t.therapies.learnMore} <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/therapies/generational-trauma">
                <Card className="h-full hover:shadow-lg hover:border-primary/30 transition-all cursor-pointer border-2">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{t.therapies.generationalTrauma.title}</CardTitle>
                    <CardDescription>{t.therapies.generationalTrauma.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-primary font-medium">
                      {t.therapies.learnMore} <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-accent/5 to-transparent"
        >
          <div className="container mx-auto max-w-2xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">{t.contact.title}</h2>
              <p className="text-lg text-muted-foreground text-balance">{t.contact.subtitle}</p>
            </div>

            <Card className="border-2 border-primary/10 shadow-md">
              <CardContent className="p-8">
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}
