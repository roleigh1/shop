import Navbar from "../../Nav/Navbar";
import Footer from "../Footer";
export default function AGB() {
    const sections = [
        {
            title: "1. Geltungsbereich",
            content: [
                "Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für die Nutzung der Website und für Bestellungen, die über den Onlineshop der Gärtnerei Leitner getätigt werden.",
                "Mit einer Bestellung über den Onlineshop erklärt sich der Kunde mit diesen AGB einverstanden, soweit diese wirksam in den Vertrag einbezogen wurden.",
                "Abweichende Bedingungen des Kunden gelten nur, wenn sie ausdrücklich vereinbart wurden."
            ],
        },
        {
            title: "2. Anbieter",
            content: [
                "Gärtnerei Leitner",
                "Betreiber: [Vor- und Nachname bzw. Firmenname]",
                "Anschrift: [Vollständige Geschäftsadresse]",
                "E-Mail: [E-Mail-Adresse]",
                "Telefon: [Telefonnummer]",
                "Bitte ergänze vor der Veröffentlichung die vollständigen Angaben des tatsächlichen Betreibers."
            ],
        },
        {
            title: "3. Angebot und Warenverfügbarkeit",
            content: [
                "Die im Onlineshop dargestellten Produkte und Preise stellen grundsätzlich eine Aufforderung zur Abgabe einer Bestellung dar und sind noch kein verbindliches Angebot des Betreibers.",
                "Die angebotenen Waren umfassen insbesondere Obst, Gemüse, Kräuter und Pilze.",
                "Da es sich teilweise um saisonale und verderbliche Lebensmittel handelt, kann die Verfügbarkeit einzelner Produkte schwanken. Produktbilder dienen der Veranschaulichung; geringfügige natürliche Abweichungen bei Form, Größe, Farbe und Gewicht sind möglich.",
                "Sollte ein bestelltes Produkt nicht verfügbar sein, wird der Kunde darüber informiert. Eine Änderung oder Stornierung erfolgt im Rahmen der gesetzlichen Bestimmungen."
            ],
        },
        {
            title: "4. Bestellung und Vertragsabschluss",
            content: [
                "Der Kunde kann die gewünschten Produkte auswählen und in den Warenkorb legen. Vor dem Absenden der Bestellung können die eingegebenen Daten und die ausgewählten Produkte überprüft und korrigiert werden.",
                "Mit dem Absenden der Bestellung gibt der Kunde ein verbindliches Angebot zum Abschluss eines Kaufvertrags ab.",
                "Die automatische Bestätigung des Bestelleingangs dient zunächst der Information und stellt nicht zwingend eine Annahme des Angebots dar.",
                "Der Vertrag kommt zustande, sobald der Betreiber die Bestellung ausdrücklich annimmt oder durch eine entsprechende Handlung, beispielsweise die Bereitstellung der bestellten Waren, annimmt."
            ],
        },
        {
            title: "5. Preise und Zahlung",
            content: [
                "Alle Preise werden im Onlineshop in Euro (€) angegeben. Ob Umsatzsteuer enthalten ist oder aufgrund einer gesetzlichen Steuerbefreiung nicht ausgewiesen wird, richtet sich nach dem jeweils geltenden Steuerrecht.",
                "Etwaige zusätzliche Kosten, insbesondere Versand- oder Bereitstellungskosten, werden dem Kunden vor Abschluss der Bestellung angezeigt.",
                "Die verfügbaren Zahlungsmethoden werden im Bestellprozess angezeigt.",
                "Der Gesamtbetrag ist entsprechend der im Bestellprozess angegebenen Zahlungsbedingungen zu begleichen."
            ],
        },
        {
            title: "6. Abholung und Bereitstellung",
            content: [
                "Die bestellten Waren werden grundsätzlich zur Abholung an einem im Onlineshop angebotenen Abholstandort bereitgestellt.",
                "Die jeweils verfügbaren Abholorte, Abholzeiten und sonstigen Abholbedingungen werden im Onlineshop oder im Rahmen der Bestellbestätigung bekannt gegeben.",
                "Der Kunde ist dafür verantwortlich, die Bestellung innerhalb des vereinbarten Zeitraums abzuholen.",
                "Bei verspäteter oder unterlassener Abholung werden die gesetzlichen Bestimmungen berücksichtigt. Insbesondere bei verderblichen Waren kann eine längere Lagerung nicht gewährleistet werden."
            ],
        },
        {
            title: "7. Änderungen und Stornierungen",
            content: [
                "Änderungs- und Stornierungswünsche können an die im Onlineshop angegebenen Kontaktdaten gerichtet werden.",
                "Ob eine Änderung oder Stornierung noch möglich ist, hängt insbesondere davon ab, ob die Bestellung bereits vorbereitet oder die Ware bereitgestellt wurde.",
                "Gesetzlich bestehende Rücktritts- und Widerrufsrechte bleiben unberührt."
            ],
        },
        {
            title: "8. Gewährleistung",
            content: [
                "Es gelten die gesetzlichen Gewährleistungsbestimmungen Österreichs.",
                "Die natürliche Beschaffenheit frischer Lebensmittel kann zu geringfügigen Abweichungen führen. Dies schließt die gesetzliche Gewährleistung für tatsächlich mangelhafte Waren nicht aus.",
                "Bei Problemen mit einer Bestellung wird der Kunde gebeten, den Betreiber möglichst zeitnah zu kontaktieren und den Mangel nachvollziehbar zu beschreiben.",
                "Die gesetzlichen Rechte des Kunden werden durch diese Bestimmung nicht eingeschränkt."
            ],
        },
        {
            title: "9. Haftung",
            content: [
                "Es gelten die gesetzlichen Haftungsbestimmungen.",
                "Der Betreiber haftet insbesondere im Rahmen der gesetzlichen Vorschriften für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit sowie für vorsätzlich oder grob fahrlässig verursachte Schäden.",
                "Zwingende gesetzliche Haftungsansprüche bleiben unberührt."
            ],
        },
        {
            title: "10. Datenschutz",
            content: [
                "Personenbezogene Daten werden im Rahmen der geltenden Datenschutzbestimmungen verarbeitet.",
                "Weitere Informationen zur Verarbeitung personenbezogener Daten, zu den Verarbeitungszwecken und zu den Rechten der betroffenen Personen sind in der Datenschutzerklärung des Onlineshops enthalten."
            ],
        },
        {
            title: "11. Verbraucherrechte und Rücktritt",
            content: [
                "Für Verbraucher gelten die jeweils anwendbaren gesetzlichen Bestimmungen, insbesondere jene des österreichischen Verbraucherrechts.",
                "Bei Fernabsatzverträgen kann grundsätzlich ein gesetzliches Rücktrittsrecht bestehen. Für bestimmte Waren und Vertragsarten gelten jedoch gesetzliche Ausnahmen.",
                "Insbesondere kann bei Waren, die schnell verderben können oder deren Verfallsdatum schnell überschritten würde, eine Ausnahme vom gesetzlichen Rücktrittsrecht bestehen.",
                "Ob ein Rücktrittsrecht besteht, ist anhand der konkreten Ware und des jeweiligen Vertrags zu beurteilen. Zwingende gesetzliche Informationspflichten und Verbraucherrechte bleiben unberührt."
            ],
        },
        {
            title: "12. Anwendbares Recht",
            content: [
                "Es gilt österreichisches Recht unter Ausschluss der Verweisungsnormen des internationalen Privatrechts und des UN-Kaufrechts, soweit dies gesetzlich zulässig ist.",
                "Gegenüber Verbrauchern gelten diese Rechtswahl und allfällige Gerichtsstandsvereinbarungen nur insoweit, als dadurch zwingende gesetzliche Schutzbestimmungen des Staates, in dem der Verbraucher seinen gewöhnlichen Aufenthalt hat, nicht eingeschränkt werden."
            ],
        },
        {
            title: "13. Kontakt",
            content: [
                "Bei Fragen zu diesen AGB oder zu einer Bestellung kann der Betreiber über die im Impressum angegebenen Kontaktdaten kontaktiert werden."
            ],
        },
    ];

    return (
 
        <div className="container">

            <header className=" mb-5 border-gray-200 pb-8">

                <Navbar />
            </header>
      
                <div>

                    <h1 className="text-3xl font-bold tracking-tight text-[#263746] sm:text-4xl lg:text-5xl">
                        Allgemeine Geschäftsbedingungen
                    </h1>

                    <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg">
                        Hier findest du die allgemeinen Bedingungen für Bestellungen,
                        Abholung und Nutzung unseres Onlineshops.
                    </p>
                </div>

                <div className="">
           
                    {/* AGB-Inhalt */}
                    <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
                        <div className="mb-8 rounded-xl border border-[#789b83]/30 bg-[#789b83]/10 p-5">
                            <p className="text-sm leading-6 text-[#263746]">
                                <strong>Hinweis:</strong> Diese AGB müssen vor ihrer
                                Veröffentlichung an den tatsächlichen Betreiber, die
                                angebotenen Zahlungsarten, die Abholung und die geltenden
                                gesetzlichen Anforderungen angepasst werden.
                            </p>
                        </div>

                        <div className="space-y-10">
                            {sections.map((section, index) => (
                                <section
                                    key={section.title}
                                    id={`agb-${index + 1}`}
                                    className="scroll-mt-8 border-b border-gray-100 pb-8 last:border-0 last:pb-0"
                                >
                                    <h2 className="mb-4 text-xl font-bold text-[#263746] sm:text-2xl">
                                        {section.title}
                                    </h2>

                                    <div className="space-y-3">
                                        {section.content.map((paragraph, paragraphIndex) => (
                                            <p
                                                key={paragraphIndex}
                                                className="text-sm leading-7 text-gray-600 sm:text-base"
                                            >
                                                {paragraph}
                                            </p>
                                        ))}
                                    </div>
                                </section>
                            ))}
                        </div>

                        <div className="mt-10 rounded-xl bg-gray-50 p-5">
                            <p className="text-sm leading-6 text-gray-500">
                                Bei Fragen zu einer Bestellung wende dich bitte über die
                                Kontaktdaten in unserem Impressum an uns.
                            </p>
                        </div>
                    </article>
                </div>
 
            <div className="mt-10">
                <Footer />
            </div>
        </div >


    );
}
