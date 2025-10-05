import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function LossTraumaPage() {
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

          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">Verlusttrauma</h1>

          <Card className="mb-8 border-none shadow-sm">
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Der Verlust eines geliebten Menschen, besonders wenn er früh oder plötzlich eintritt, kann tiefe
                traumatische Spuren hinterlassen. Verlusttraumata betreffen nicht nur die Trauer selbst, sondern können
                das gesamte Lebensgefühl und Beziehungsmuster prägen.
              </p>

              <h2 className="text-2xl font-serif font-semibold mb-4">Formen von Verlusttrauma</h2>
              <ul className="space-y-3 mb-6">
                {[
                  "Früher Verlust eines oder beider Elternteile",
                  "Tod eines Geschwisters in der Kindheit",
                  "Verlust eines eigenen Kindes",
                  "Plötzlicher, unerwarteter Verlust",
                  "Verlust ohne Abschiedsmöglichkeit",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Auswirkungen</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Verlusttraumata können sich auf vielfältige Weise zeigen:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Chronische Trauer und Depression",
                  "Angst vor weiteren Verlusten",
                  "Schwierigkeiten, enge Bindungen einzugehen",
                  "Gefühl innerer Leere",
                  'Schuldgefühle ("Ich hätte etwas tun können")',
                  "Vermeidung von Erinnerungen an die verlorene Person",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Therapeutischer Ansatz</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">In der Trauerarbeit begleite ich Sie dabei:</p>
              <ul className="space-y-3 mb-6">
                {[
                  "Ihre Trauer in einem geschützten Raum auszudrücken",
                  "Die Realität des Verlustes anzuerkennen",
                  "Unausgesprochenes zu würdigen",
                  "Schuldgefühle zu verarbeiten",
                  "Einen neuen Platz für die verlorene Person zu finden",
                  "Wieder Zugang zum Leben und zur Freude zu finden",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Weg durch die Trauer</h2>
              <p className="text-muted-foreground leading-relaxed">
                Heilung bedeutet nicht, den Verlust zu vergessen oder "darüber hinwegzukommen". Es bedeutet, einen Weg
                zu finden, mit dem Verlust zu leben, die verlorene Person in Ihrem Herzen zu bewahren und gleichzeitig
                wieder am Leben teilzunehmen. Ich begleite Sie auf diesem schweren, aber heilsamen Weg.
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
