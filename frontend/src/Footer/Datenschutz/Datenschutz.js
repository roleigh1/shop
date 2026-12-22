import Navbar from "../../Nav/Navbar";
import Footer from "../Footer";

export default function PrivacyPolicy() {


    return (
        <div className="container">
            <div>
                <Navbar />
            </div>

            <main className="min-h-screen bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                <div className="mb-6 mx-auto max-w-4xl">
                    <header className=" text-center sm:mb-16">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#789b83]">
                            Datenschutz & Privatsphäre
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight text-[#263746] sm:text-4xl lg:text-5xl">
                            Datenschutzerklärung
                        </h1>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                            Informationen zum Umgang mit personenbezogenen Daten auf dieser Website.
                        </p>

                        <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-[#789b83]" />
                    </header>

                    <section className="mb-6 rounded-xl border border-slate-200 p-6 shadow-sm sm:p-8">
                        <h2 className="mb-4 text-xl font-semibold text-[#263746]">
                            1. Allgemeine Informationen
                        </h2>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            Der Schutz deiner personenbezogenen Daten ist uns wichtig.
                            In dieser Datenschutzerklärung informieren wir dich darüber,
                            welche personenbezogenen Daten im Zusammenhang mit dieser
                            Website verarbeitet werden können und welche Rechte du hast.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            Personenbezogene Daten sind Informationen, die sich auf eine
                            identifizierte oder identifizierbare Person beziehen.
                        </p>
                    </section>

                    <section className="mb-6 rounded-xl border border-slate-200 p-6 shadow-sm sm:p-8">
                        <h2 className="mb-4 text-xl font-semibold text-[#263746]">
                            2. Verantwortlicher
                        </h2>

                        <p className="mb-4 text-sm leading-7 text-slate-600 sm:text-base">
                            Verantwortlich für die Verarbeitung personenbezogener Daten ist:
                        </p>

                        <address className="not-italic text-sm leading-7 text-slate-600 sm:text-base">
                            <span className="font-semibold text-[#263746]">
                                Gärtnerei Leitner
                            </span>
                            <br />
                            Musterstraße 12
                            <br />
                            1110 Wien, Österreich
                            <br />
                            E-Mail:{" "}
                            <a
                                href="mailto:hallo@beispiel.at"
                                className="break-all text-[#789b83] hover:underline"
                            >
                                hallo@beispiel.at
                            </a>
                        </address>
                    </section>

                    <section className="mb-6 rounded-xl border border-slate-200 p-6 shadow-sm sm:p-8">
                        <h2 className="mb-4 text-xl font-semibold text-[#263746]">
                            3. Hosting und Server-Logfiles
                        </h2>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            Beim Besuch dieser Website können technische Informationen
                            verarbeitet werden, die für den Betrieb und die Sicherheit
                            der Website erforderlich sind. Dazu können insbesondere
                            IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene
                            Seiten, Browsertyp und Betriebssystem gehören.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            Die konkrete Rechtsgrundlage, der Hostinganbieter und die
                            Speicherdauer müssen entsprechend der tatsächlichen
                            Konfiguration dieser Website angegeben werden.
                        </p>
                    </section>

                    <section className="mb-6 rounded-xl border border-slate-200 p-6 shadow-sm sm:p-8">
                        <h2 className="mb-4 text-xl font-semibold text-[#263746]">
                            4. Cookies und lokale Speicherung
                        </h2>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            Diese Website kann Cookies und vergleichbare Technologien
                            verwenden. Außerdem können Daten im lokalen Speicher des
                            Browsers (Local Storage) abgelegt werden.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            Solche Speicherungen können beispielsweise dazu dienen,
                            Warenkorbinhalte oder den Anmeldestatus zu verwalten.
                            Welche Daten tatsächlich gespeichert werden, hängt von
                            den implementierten Funktionen ab.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            Für nicht unbedingt erforderliche Cookies oder vergleichbare
                            Technologien werden gegebenenfalls erforderliche
                            Einwilligungen eingeholt.
                        </p>
                    </section>

                 
                    <section className="mb-6 rounded-xl border border-slate-200 p-6 shadow-sm sm:p-8">
                        <h2 className="mb-4 text-xl font-semibold text-[#263746]">
                            5. Kundenkonto und Bestellungen
                        </h2>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            Wenn du ein Kundenkonto erstellst oder eine Bestellung tätigst,
                            können die von dir angegebenen Daten verarbeitet werden.
                            Dazu gehören beispielsweise Name, E-Mail-Adresse, Anschrift,
                            Telefonnummer und Bestellinformationen.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            Die Daten können zur Verwaltung des Kundenkontos, zur
                            Bearbeitung von Bestellungen, zur Kommunikation und zur
                            Erfüllung gesetzlicher Verpflichtungen verwendet werden.
                            Die Speicherdauer richtet sich nach dem jeweiligen Zweck
                            und den geltenden gesetzlichen Vorgaben.
                        </p>
                    </section>

                    
                    <section className="mb-6 rounded-xl border border-slate-200 p-6 shadow-sm sm:p-8">
                        <h2 className="mb-4 text-xl font-semibold text-[#263746]">
                            6. Profilbilder
                        </h2>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            Wenn du in deinem Kundenkonto ein Profilbild hochlädst,
                            wird die Bilddatei verarbeitet und gespeichert, um sie
                            deinem Konto zuzuordnen und innerhalb der Website anzuzeigen.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            Die konkrete Speicherdauer, der Speicherort und die
                            Zugriffsmöglichkeiten richten sich nach der technischen
                            Umsetzung. Profilbilder sollten nur so zugänglich sein,
                            wie es für den vorgesehenen Zweck erforderlich ist.
                        </p>
                    </section>

                    <section className="mb-6 rounded-xl border border-slate-200 p-6 shadow-sm sm:p-8">
                        <h2 className="mb-4 text-xl font-semibold text-[#263746]">
                            7. Zahlungsabwicklung
                        </h2>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            Für die Abwicklung von Onlinezahlungen kann ein externer
                            Zahlungsdienstleister eingesetzt werden. Dabei können
                            die für die Zahlungsabwicklung notwendigen Bestell- und
                            Transaktionsdaten an diesen Anbieter übermittelt werden.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            Falls Stripe verwendet wird, müssen die konkrete Integration,
                            die beteiligten Verantwortlichen und die damit verbundene
                            Datenverarbeitung anhand der tatsächlich eingesetzten
                            Stripe-Dienste beschrieben werden.
                        </p>
                    </section>

                    <section className="mb-6 rounded-xl border border-slate-200 p-6 shadow-sm sm:p-8">
                        <h2 className="mb-4 text-xl font-semibold text-[#263746]">
                            8. Newsletter
                        </h2>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            Wenn du dich für unseren Newsletter anmeldest, wird deine
                            E-Mail-Adresse verarbeitet, um dir Informationen per E-Mail
                            zuzusenden. Weitere Daten werden nur verarbeitet, sofern
                            sie tatsächlich erhoben werden und eine entsprechende
                            Rechtsgrundlage besteht.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            Eine erteilte Einwilligung kannst du jederzeit mit Wirkung
                            für die Zukunft widerrufen. Wenn ein externer E-Mail-Dienst
                            eingesetzt wird, müssen dessen Anbieter und die damit
                            verbundene Datenverarbeitung konkret angegeben werden.
                        </p>
                    </section>

                    <section className="mb-6 rounded-xl border border-slate-200 p-6 shadow-sm sm:p-8">
                        <h2 className="mb-4 text-xl font-semibold text-[#263746]">
                            9. Kontaktaufnahme
                        </h2>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            Wenn du uns per E-Mail oder über ein Kontaktformular
                            kontaktierst, verarbeiten wir die von dir übermittelten
                            Angaben, um deine Anfrage zu bearbeiten und darauf zu antworten.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            Die Daten werden nur so lange gespeichert, wie dies für
                            die Bearbeitung der Anfrage erforderlich ist oder gesetzliche
                            Aufbewahrungspflichten beziehungsweise andere zulässige
                            Gründe eine längere Speicherung rechtfertigen.
                        </p>
                    </section>

         
                    <section className="mb-6 rounded-xl border border-slate-200 p-6 shadow-sm sm:p-8">
                        <h2 className="mb-4 text-xl font-semibold text-[#263746]">
                            10. Deine Datenschutzrechte
                        </h2>

                        <p className="mb-5 text-sm leading-7 text-slate-600 sm:text-base">
                            Im Rahmen der gesetzlichen Voraussetzungen stehen dir
                            insbesondere folgende Rechte zu:
                        </p>

                        <ul className="space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
                            {[
                                {
                                    title: "Auskunft",
                                    text: "Du kannst Auskunft über die Verarbeitung deiner personenbezogenen Daten verlangen."
                                },
                                {
                                    title: "Berichtigung",
                                    text: "Du kannst die Korrektur unrichtiger Daten verlangen."
                                },
                                {
                                    title: "Löschung",
                                    text: "Unter bestimmten Voraussetzungen kannst du die Löschung deiner Daten verlangen."
                                },
                                {
                                    title: "Einschränkung",
                                    text: "Du kannst unter den gesetzlichen Voraussetzungen die Einschränkung der Verarbeitung verlangen."
                                },
                                {
                                    title: "Datenübertragbarkeit",
                                    text: "Du kannst unter bestimmten Voraussetzungen die Übertragung deiner Daten verlangen."
                                },
                                {
                                    title: "Widerspruch",
                                    text: "Du kannst unter den gesetzlichen Voraussetzungen der Verarbeitung deiner Daten widersprechen."
                                },
                                {
                                    title: "Widerruf",
                                    text: "Eine Einwilligung kannst du jederzeit mit Wirkung für die Zukunft widerrufen."
                                }
                            ].map((right) => (
                                <li key={right.title} className="flex items-start gap-3">
                                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#789b83]" />

                                    <span>
                                        <strong className="text-[#263746]">
                                            {right.title}:
                                        </strong>{" "}
                                        {right.text}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </section>


                    <section className="mb-6 rounded-xl border border-slate-200 p-6 shadow-sm sm:p-8">
                        <h2 className="mb-4 text-xl font-semibold text-[#263746]">
                            11. Beschwerderecht
                        </h2>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            Wenn du der Ansicht bist, dass die Verarbeitung deiner
                            personenbezogenen Daten gegen Datenschutzrecht verstößt,
                            kannst du Beschwerde bei der zuständigen Aufsichtsbehörde
                            einlegen.
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                            In Österreich ist dies grundsätzlich die{" "}
                            <a
                                href="https://www.dsb.gv.at/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-[#789b83] hover:underline"
                            >
                                Österreichische Datenschutzbehörde
                            </a>.
                        </p>
                    </section>


                    <section className="rounded-xl border border-[#789b83]/30 bg-[#789b83]/10 p-6 sm:p-8">
                        <h2 className="mb-3 text-xl font-semibold text-[#263746]">
                            12. Hinweis zum Portfolio-Projekt
                        </h2>

                        <p className="text-sm leading-7 text-slate-600 sm:text-base">
                            Diese Website wurde als Portfolio- und Demonstrationsprojekt
                            entwickelt. Die Datenschutzhinweise sind an die tatsächlich
                            eingesetzten Funktionen, Dienste und Datenverarbeitungen
                            anzupassen.
                        </p>
                    </section>

                    <p className="mt-10 text-center text-xs text-slate-400 sm:mt-12 sm:text-sm">
                        Stand: Oktober 2026
                    </p>

                </div>
            </main>
            <div>
                <Footer />
            </div>
        </div>
    );
}
