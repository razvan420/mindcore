import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function GenerationalTraumaPage() {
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

          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">Generationsübergreifende Traumata</h1>

          <Card className="mb-8 border-none shadow-sm">
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Traumata werden über Generationen weitergegeben. Was unsere Eltern und Großeltern erlebt haben, prägt
                auch unser Leben – oft ohne dass wir uns dessen bewusst sind. Die Verarbeitung dieser
                transgenerationalen Traumata ist ein wichtiger Schritt zur eigenen Heilung.
              </p>

              <h2 className="text-2xl font-serif font-semibold mb-4">Wie Traumata weitergegeben werden</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Traumatisierte Eltern können ihren Kindern oft nicht die emotionale Sicherheit geben, die diese
                brauchen. Die Traumata zeigen sich in:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Emotionaler Unverfügbarkeit der Eltern",
                  "Übertragung von Ängsten und Überlebensstrategien",
                  "Unausgesprochenen Familiengeheimnissen",
                  "Wiederholung destruktiver Beziehungsmuster",
                  "Unerklärlichen Ängsten und Symptomen",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Auswirkungen auf Ihr Leben</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Generationsübergreifende Traumata können sich zeigen in:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Unerklärlichen Ängsten und Symptomen",
                  "Gefühl, eine Last zu tragen, die nicht die eigene ist",
                  "Wiederholung von Familienmustern trotz besserem Wissen",
                  "Schwierigkeiten, sich von der Familie zu lösen",
                  "Loyalitätskonflikte",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Therapeutischer Ansatz</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                In der Arbeit mit generationsübergreifenden Traumata:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Erforschen wir Ihre Familiengeschichte",
                  "Verstehen wir die Traumata Ihrer Eltern und Großeltern",
                  "Trennen wir, was zu Ihnen gehört und was nicht",
                  "Lösen wir destruktive Loyalitäten auf",
                  "Entwickeln wir neue, gesunde Muster",
                  "Befreien wir Sie von übernommenen Lasten",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Weg zur Befreiung</h2>
              <p className="text-muted-foreground leading-relaxed">
                Die Arbeit mit generationsübergreifenden Traumata ermöglicht es Ihnen, die Kette der Weitergabe zu
                durchbrechen. Sie können sich von Lasten befreien, die nicht die Ihren sind, und ein selbstbestimmtes
                Leben führen. Gleichzeitig entwickeln Sie Mitgefühl für Ihre Vorfahren und deren Schicksale.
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
