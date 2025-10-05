import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function SexualityTraumaPage() {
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

          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">Trauma der Sexualität</h1>

          <Card className="mb-8 border-none shadow-sm">
            <CardContent className="p-8">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Sexuelle Traumata gehören zu den tiefgreifendsten Verletzungen, die ein Mensch erfahren kann. Sie
                betreffen nicht nur die Sexualität selbst, sondern das gesamte Körpergefühl, Selbstwertgefühl und die
                Fähigkeit, Vertrauen aufzubauen.
              </p>

              <h2 className="text-2xl font-serif font-semibold mb-4">Symptome und Anzeichen</h2>
              <ul className="space-y-3 mb-6">
                {[
                  "Fehlende oder fragmentierte Erinnerungen an die Kindheit",
                  "Ablehnung des eigenen Körpers",
                  "Emotionale Taubheit oder Dissoziation",
                  "Chronische körperliche Beschwerden ohne organische Ursache",
                  "Suchtverhalten (Alkohol, Drogen, Medikamente)",
                  "Depression oder Aggression",
                  "Sexualität als Ablenkungsmechanismus",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Therapeutischer Ansatz</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Die Arbeit mit sexuellen Traumata erfordert besondere Sensibilität und einen geschützten therapeutischen
                Rahmen. In meiner Praxis:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  "Schaffen wir einen absolut sicheren Raum für Ihre Geschichte",
                  "Arbeiten wir in Ihrem Tempo, ohne Druck",
                  "Verarbeiten wir traumatische Erinnerungen behutsam",
                  "Stärken wir die Verbindung zu Ihrem Körper",
                  "Entwickeln wir ein positives Körpergefühl",
                  "Bauen wir Vertrauen in sich selbst und andere auf",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-2xl font-serif font-semibold mb-4">Weg zur Heilung</h2>
              <p className="text-muted-foreground leading-relaxed">
                Heilung von sexuellen Traumata ist möglich. Es bedeutet, wieder Zugang zu Ihrem Körper und Ihren
                Gefühlen zu finden, Scham und Schuld abzulegen und ein selbstbestimmtes, erfülltes Leben zu führen. Ich
                begleite Sie auf diesem Weg mit Respekt, Empathie und professioneller Expertise.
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
