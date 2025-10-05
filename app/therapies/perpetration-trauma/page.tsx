import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function PerpetrationTraumaPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <Link
            href="/#therapies"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Zurück zu Therapiebereichen
          </Link>

          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">Trauma der eigenen Täterschaft</h1>

          <Card className="mb-8 border-none shadow-sm">
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Das Trauma der eigenen Täterschaft entsteht, wenn Menschen selbst anderen Schaden zugefügt haben. Die
                damit verbundenen Schuld- und Schamgefühle können lähmend sein und verhindern oft, dass Betroffene Hilfe
                suchen.
              </p>

              <h2 className="text-2xl font-serif font-semibold mb-4">Symptome und Anzeichen</h2>
              <ul className="space-y-3 mb-6">
                {[
                  "Starke Schuld- und Schamgefühle",
                  "Unfähigkeit, die Wahrheit auszusprechen",
                  "Andauernde existenzbedrohliche Konflikte mit anderen",
                  "Selbstvorwürfe und Selbstbestrafung",
                  "Vermeidung von Verantwortung oder übermäßige Selbstbeschuldigung",
                  "Schwierigkeiten, Vergebung anzunehmen",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Therapeutischer Ansatz</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Die Arbeit mit Tätertraumata erfordert einen wertfreien, aber ehrlichen therapeutischen Raum. In der
                Therapie:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Schaffen wir einen Raum ohne Verurteilung",
                  "Verstehen wir die Hintergründe Ihrer Handlungen",
                  "Arbeiten wir an der Übernahme von Verantwortung",
                  "Verarbeiten wir Schuld- und Schamgefühle",
                  "Entwickeln wir Wege zur Wiedergutmachung",
                  "Finden wir einen Weg zu Selbstvergebung",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Weg zur Verantwortung und Heilung</h2>
              <p className="text-muted-foreground leading-relaxed">
                Heilung bedeutet nicht, das Geschehene ungeschehen zu machen, sondern Verantwortung zu übernehmen, die
                Wahrheit auszusprechen und einen konstruktiven Umgang mit der eigenen Vergangenheit zu finden. Es geht
                darum, aus destruktiven Mustern auszubrechen und ein verantwortungsvolles, authentisches Leben zu
                führen.
              </p>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/#contact" className="flex-1">
              <Button size="lg" className="w-full rounded-full">
                Termin vereinbaren
              </Button>
            </Link>
            <Link href="/trauma-checklist" className="flex-1">
              <Button size="lg" variant="outline" className="w-full rounded-full bg-transparent">
                Trauma-Checkliste
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
