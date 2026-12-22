import Navbar from "../../Nav/Navbar";
import Footer from "../Footer";

export default function Widerrufsbelehrung() {
    const sections = [
        {
            title: "Widerrufsrecht",
            content: [
                "Verbraucher haben bei Fernabsatzverträgen grundsätzlich das Recht, binnen 14 Tagen ohne Angabe von Gründen vom Vertrag zurückzutreten. In Österreich wird hierfür üblicherweise der Begriff Rücktrittsrecht verwendet.",
                "Bitte beachte, dass dieses Recht für bestimmte Waren gesetzlich ausgeschlossen sein kann. Das betrifft insbesondere Waren, die schnell verderben können."
            ]
        },
        {
            title: "1. Rücktrittsfrist",
            content: [
                "Die Rücktrittsfrist beträgt grundsätzlich 14 Tage.",
                "Bei Kaufverträgen über Waren beginnt die Frist mit dem Tag, an dem der Verbraucher oder ein von ihm benannter Dritter, der nicht Beförderer ist, die Ware in Besitz genommen hat. Bei mehreren Waren einer einheitlichen Bestellung, die getrennt geliefert werden, gelten die gesetzlichen Sonderregelungen.",
                "Zur Wahrung der Frist genügt es, dass die Rücktrittserklärung vor Ablauf der Rücktrittsfrist abgesendet wird."
            ]
        },
        {
            title: "2. Ausübung des Rücktrittsrechts",
            content: [
                "Um das Rücktrittsrecht auszuüben, muss der Verbraucher den Betreiber des Onlineshops mittels einer eindeutigen Erklärung über den Entschluss informieren, vom Vertrag zurückzutreten.",
                "Die Erklärung kann beispielsweise per E-Mail oder per Post erfolgen. Sie muss den Wunsch zum Rücktritt eindeutig erkennen lassen.",
                "Die Kontaktdaten des Betreibers sind im Impressum dieser Website angegeben. Zur besseren Zuordnung sollten die Bestellnummer und die betroffenen Produkte angegeben werden.",
                "Die Verwendung des nachstehenden Muster-Rücktrittsformulars ist freiwillig."
            ]
        },
        {
            title: "3. Folgen des Rücktritts",
            content: [
                "Wenn ein Verbraucher wirksam von einem Vertrag zurücktritt, werden die erhaltenen Zahlungen nach Maßgabe der gesetzlichen Bestimmungen zurückerstattet.",
                "Die Rückzahlung erfolgt grundsätzlich unverzüglich und spätestens binnen 14 Tagen ab dem Tag, an dem die Mitteilung über den Rücktritt beim Betreiber eingegangen ist. Der Betreiber kann die Rückzahlung verweigern, bis er die Waren zurückerhalten hat oder der Verbraucher einen Nachweis über die Rücksendung erbracht hat, je nachdem, welches der frühere Zeitpunkt ist. Dies gilt nur, soweit eine solche Rückgabe nach Art der Ware und den gesetzlichen Bestimmungen in Betracht kommt.",
                "Für die Rückzahlung wird grundsätzlich dasselbe Zahlungsmittel verwendet, das bei der ursprünglichen Transaktion eingesetzt wurde, sofern nichts anderes vereinbart wurde und dem Verbraucher dadurch keine Kosten entstehen.",
                "Gesetzliche Ausnahmen und Besonderheiten, insbesondere bei schnell verderblichen Lebensmitteln, bleiben unberührt."
            ]
        },
        {
            title: "4. Ausschluss des Rücktrittsrechts bei verderblichen Waren",
            content: [
                "Gemäß den gesetzlichen Bestimmungen besteht kein Rücktrittsrecht bei Waren, die schnell verderben können oder deren Verfallsdatum schnell überschritten würde.",
                "Dies kann insbesondere frisches Obst, Gemüse, Kräuter und Pilze betreffen, sofern die gesetzlichen Voraussetzungen erfüllt sind.",
                "Nicht sämtliche Produkte eines Lebensmittelshops sind automatisch vom Rücktrittsrecht ausgeschlossen. Ob eine Ausnahme gilt, hängt von der jeweiligen Ware und den gesetzlichen Voraussetzungen ab.",
                "Gesetzliche Ansprüche wegen mangelhafter oder beschädigter Ware bleiben von einem Ausschluss des Rücktrittsrechts unberührt."
            ]
        },
        {
            title: "5. Mängel und beschädigte Waren",
            content: [
                "Das gesetzliche Rücktrittsrecht ist von den gesetzlichen Gewährleistungsrechten zu unterscheiden.",
                "Sollte eine Bestellung unvollständig sein oder sollten Produkte beschädigt oder mangelhaft übergeben werden, bitten wir um eine möglichst zeitnahe Kontaktaufnahme.",
                "Bitte beschreibe das Problem möglichst genau und gib, wenn möglich, deine Bestellnummer an.",
                "Die gesetzlichen Gewährleistungsrechte bleiben uneingeschränkt bestehen."
            ]
        },
        {
            title: "6. Muster-Rücktrittsformular",
            content: [
                "Wenn du von einem Vertrag zurücktreten möchtest und ein gesetzliches Rücktrittsrecht besteht, kannst du das folgende Muster verwenden. Die Verwendung des Formulars ist nicht verpflichtend."
            ]
        },
        {
            title: "7. Kontakt",
            content: [
                "Bei Fragen zum Rücktrittsrecht oder zu einer Bestellung kannst du uns über die im Impressum angegebenen Kontaktdaten erreichen."
            ]
        }
    ];

    return (
        <div className=" container">
            <header className="  pb-8">
                <Navbar />
            </header>

            <main className="min-h-screen px-4 pb-12 ">
    
                <div className="">
                    <span className="inline-block rounded-full bg-[#789b83]/15 px-4 py-1.5 text-sm font-medium text-[#55745f]">
                        Gärtnerei Leitner
                    </span>

                    <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#263746] sm:text-4xl lg:text-5xl">
                        Widerrufsbelehrung
                    </h1>

                    <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg">
                        Informationen über das gesetzliche Rücktrittsrecht,
                        die Rücktrittsfrist und die Vorgehensweise bei
                        Bestellungen in unserem Onlineshop.
                    </p>
                </div>

                <div className="">

                  
             
                    <article className="min-w-0 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">

                        <div className="mb-8 rounded-xl border border-[#789b83]/30 bg-[#789b83]/10 p-5">
                            <h2 className="mb-2 font-semibold text-[#263746]">
                                Wichtiger Hinweis
                            </h2>

                            <p className="text-sm leading-6 text-gray-600">
                                Das gesetzliche Rücktrittsrecht kann bei
                                schnell verderblichen Lebensmitteln
                                ausgeschlossen sein. Die konkrete
                                Anwendbarkeit richtet sich nach der
                                jeweiligen Ware und den gesetzlichen
                                Bestimmungen.
                            </p>
                        </div>

                        <div className="space-y-10">
                            {sections.map((section, index) => (
                                <section
                                    key={section.title}
                                    id={`widerruf-${index + 1}`}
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

                                    {/* Musterformular */}
                                    {index === 6 && (
                                        <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-5 sm:p-6">
                                            <h3 className="mb-4 font-bold text-[#263746]">
                                                Muster für eine Rücktrittserklärung
                                            </h3>

                                            <div className="space-y-4 text-sm leading-7 text-gray-600">
                                                <p>
                                                    An: Gärtnerei Leitner
                                                </p>

                                                <p>
                                                    E-Mail: [E-Mail-Adresse]
                                                </p>

                                                <p>
                                                    Hiermit trete ich vom
                                                    folgenden Kaufvertrag zurück:
                                                </p>

                                                <div className="space-y-3">
                                                    <div>
                                                        <p className="font-medium text-[#263746]">
                                                            Bestellte Produkte:
                                                        </p>
                                                        <div className="mt-2 h-8 border-b border-gray-300" />
                                                    </div>

                                                    <div>
                                                        <p className="font-medium text-[#263746]">
                                                            Bestellt am / erhalten am:
                                                        </p>
                                                        <div className="mt-2 h-8 border-b border-gray-300" />
                                                    </div>

                                                    <div>
                                                        <p className="font-medium text-[#263746]">
                                                            Name des Verbrauchers:
                                                        </p>
                                                        <div className="mt-2 h-8 border-b border-gray-300" />
                                                    </div>

                                                    <div>
                                                        <p className="font-medium text-[#263746]">
                                                            Anschrift des Verbrauchers:
                                                        </p>
                                                        <div className="mt-2 h-8 border-b border-gray-300" />
                                                    </div>

                                                    <div>
                                                        <p className="font-medium text-[#263746]">
                                                            Datum:
                                                        </p>
                                                        <div className="mt-2 h-8 border-b border-gray-300" />
                                                    </div>
                                                </div>
                                            </div>

                                            <p className="mt-5 text-xs leading-5 text-gray-500">
                                                Dieses Muster ist freiwillig.
                                                Ein Rücktritt kann auch durch
                                                eine andere eindeutige Erklärung
                                                erfolgen, sofern ein gesetzliches
                                                Rücktrittsrecht besteht.
                                            </p>
                                        </div>
                                    )}
                                </section>
                            ))}
                        </div>

                        <div className="mt-10 rounded-xl bg-gray-50 p-5">
                            <p className="text-sm leading-6 text-gray-500">
                                Diese Informationen ersetzen keine
                                individuelle Rechtsberatung. Maßgeblich
                                sind die jeweils geltenden gesetzlichen
                                Bestimmungen.
                            </p>
                        </div>
                    </article>
                </div>
            </main>

            <div className="mt-10">
                <Footer />
            </div>
        </div>
    );
}
