import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Zurück zur Startseite</span>
          </Link>

          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-lg border border-border">
            <h1 className="text-4xl font-bold text-foreground mb-4">Cookie-Richtlinie</h1>
            <p className="text-sm text-muted-foreground mb-8">
              Zuletzt aktualisiert: {new Date().toLocaleDateString("de-DE")}
            </p>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <p className="text-foreground leading-relaxed">
                  Diese Cookie-Richtlinie erklärt, was Cookies sind und wie wir sie auf unserer Website verwenden. Wir
                  empfehlen, diese Richtlinie zu lesen, um zu verstehen, welche Art von Cookies wir verwenden, welche
                  Informationen wir sammeln und wie diese Informationen verwendet werden.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Was sind Cookies?</h2>
                <p className="text-foreground leading-relaxed">
                  Cookies sind kleine Textdateien, die auf Ihrem Computer oder Mobilgerät abgelegt werden, wenn Sie eine
                  Website besuchen. Cookies werden häufig verwendet, um Websites funktionsfähig zu machen oder
                  effizienter zu gestalten sowie um Informationen an die Website-Betreiber zu liefern.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Wie wir Cookies verwenden</h2>
                <p className="text-foreground leading-relaxed">
                  Wir verwenden nur essenzielle Cookies, die für den Betrieb unserer Website unbedingt erforderlich
                  sind. Diese Cookies ermöglichen es Ihnen, auf der Website zu navigieren und ihre Funktionen zu nutzen,
                  wie z.B. Spracheinstellungen.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Essenzielle Cookies</h2>
                <p className="text-foreground leading-relaxed mb-4">
                  Diese Cookies sind für die Funktion der Website erforderlich und können in unseren Systemen nicht
                  deaktiviert werden. Sie werden normalerweise nur als Reaktion auf Ihre Aktionen gesetzt, wie z.B. das
                  Festlegen von Datenschutzeinstellungen, das Anmelden oder das Ausfüllen von Formularen.
                </p>
                <div className="bg-muted rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">
                    <strong>Beispiele:</strong> Spracheinstellungen, Cookie-Zustimmung
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Ihre Wahlmöglichkeiten</h2>
                <p className="text-foreground leading-relaxed">
                  Sie können Cookies nach Belieben kontrollieren und/oder löschen. Sie können alle Cookies löschen, die
                  bereits auf Ihrem Computer gespeichert sind, und Sie können die meisten Browser so einstellen, dass
                  sie das Setzen von Cookies verhindern. Wenn Sie dies tun, müssen Sie jedoch möglicherweise bei jedem
                  Besuch einer Website einige Einstellungen manuell anpassen.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Kontaktieren Sie uns</h2>
                <p className="text-foreground leading-relaxed">
                  Wenn Sie Fragen zu unserer Cookie-Richtlinie haben, kontaktieren Sie uns bitte über das{" "}
                  <Link href="/#contact" className="text-primary hover:text-primary/80 underline underline-offset-4">
                    Kontaktformular
                  </Link>{" "}
                  auf der Website.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
