"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { submitTraumaChecklist } from "@/app/actions"
import { Loader2 } from "lucide-react"
import { translations, traumaChecklistItems, type Language } from "@/lib/translations"

export function TraumaChecklistForm() {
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

  const t = translations[language].traumaChecklist
  const items = traumaChecklistItems[language]

  const traumaCategories = [
    {
      id: "generational",
      title: t.categories.generational,
      items: items.generational,
    },
    {
      id: "identity",
      title: t.categories.identity,
      items: items.identity,
    },
    {
      id: "love",
      title: t.categories.love,
      items: items.love,
    },
    {
      id: "sexuality",
      title: t.categories.sexuality,
      items: items.sexuality,
    },
    {
      id: "perpetration",
      title: t.categories.perpetration,
      items: items.perpetration,
    },
    {
      id: "loss",
      title: t.categories.loss,
      items: items.loss,
    },
  ]

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    setMessage(null)

    try {
      const result = await submitTraumaChecklist(formData)

      if (result.success) {
        setMessage({
          type: "success",
          text: t.success,
        })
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
    <form action={handleSubmit} className="space-y-8">
      {traumaCategories.map((category) => (
        <Card key={category.id} className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-2xl font-serif">{category.title}</CardTitle>
            <CardDescription>
              {language === "ro"
                ? "Bifați afirmațiile care se aplică în cazul dumneavoastră"
                : language === "en"
                  ? "Check the statements that apply to you"
                  : "Markieren Sie die Aussagen, die auf Sie zutreffen"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {category.items.map((item, index) => (
              <div key={index} className="flex items-start space-x-3">
                <Checkbox id={`${category.id}-${index}`} name={`${category.id}-${index}`} disabled={isSubmitting} />
                <Label
                  htmlFor={`${category.id}-${index}`}
                  className="text-sm leading-relaxed cursor-pointer font-normal"
                >
                  {item}
                </Label>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      {message && (
        <div
          className={`p-4 rounded-lg text-sm ${
            message.type === "success" ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4">
        <Button type="submit" size="lg" className="flex-1 rounded-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              {t.submitting}
            </>
          ) : (
            t.submit
          )}
        </Button>
        <Button
          type="button"
          size="lg"
          variant="outline"
          className="flex-1 rounded-full bg-transparent"
          onClick={() => {
            const form = document.querySelector("form") as HTMLFormElement
            form?.reset()
            setMessage(null)
          }}
          disabled={isSubmitting}
        >
          {language === "ro" ? "Resetează" : language === "en" ? "Reset" : "Zurücksetzen"}
        </Button>
      </div>
    </form>
  )
}
