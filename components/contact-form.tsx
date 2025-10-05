"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { submitContactForm } from "@/app/actions"
import { Loader2, Heart } from "lucide-react"
import { translations, type Language } from "@/lib/translations"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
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

  const t = translations[language].contact.form

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    setMessage(null)

    try {
      const result = await submitContactForm(formData)

      if (result.success) {
        setMessage({ type: "success", text: t.success })
        const form = document.getElementById("contact-form") as HTMLFormElement
        form?.reset()
      } else {
        setMessage({ type: "error", text: t.error })
      }
    } catch (error) {
      setMessage({ type: "error", text: t.error })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
      <div className="mb-6 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
          <Heart className="w-6 h-6 text-accent" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">
          {language === "ro" && "Să vorbim despre nevoile tale"}
          {language === "en" && "Let's talk about your needs"}
          {language === "de" && "Lassen Sie uns über Ihre Bedürfnisse sprechen"}
        </h3>
        <p className="text-muted-foreground text-sm">
          {language === "ro" &&
            "Fiecare mesaj este primit cu grijă și respect. Îți voi răspunde în cel mai scurt timp posibil."}
          {language === "en" &&
            "Every message is received with care and respect. I will respond to you as soon as possible."}
          {language === "de" &&
            "Jede Nachricht wird mit Sorgfalt und Respekt empfangen. Ich werde Ihnen so schnell wie möglich antworten."}
        </p>
      </div>

      <form id="contact-form" action={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-foreground font-medium">
            {t.name}
          </Label>
          <Input
            id="name"
            name="name"
            required
            placeholder={t.name}
            disabled={isSubmitting}
            className="border-border focus:border-primary transition-colors"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-foreground font-medium">
            {t.email}
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder={t.email}
            disabled={isSubmitting}
            className="border-border focus:border-primary transition-colors"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="message" className="text-foreground font-medium">
            {t.message}
          </Label>
          <Textarea
            id="message"
            name="message"
            required
            placeholder={
              language === "ro"
                ? "Împărtășește-mi gândurile tale... Acest spațiu este al tău."
                : language === "en"
                  ? "Share your thoughts with me... This space is yours."
                  : "Teilen Sie mir Ihre Gedanken mit... Dieser Raum gehört Ihnen."
            }
            rows={5}
            disabled={isSubmitting}
            className="border-border focus:border-primary transition-colors resize-none"
          />
        </div>

        {message && (
          <div
            className={`p-4 rounded-xl text-sm border ${
              message.type === "success"
                ? "bg-secondary/10 text-secondary border-secondary/20"
                : "bg-destructive/10 text-destructive border-destructive/20"
            }`}
          >
            {message.text}
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium shadow-md hover:shadow-lg transition-all"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              {t.sending}
            </>
          ) : (
            <>
              <Heart className="w-4 h-4 mr-2" />
              {t.send}
            </>
          )}
        </Button>
      </form>
    </div>
  )
}
