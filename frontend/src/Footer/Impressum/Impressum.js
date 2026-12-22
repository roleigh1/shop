import Navbar from "../../Nav/Navbar";
import Footer from "../Footer";
export default function Impressum() {

    return (
        <div className="container">
            <div>
                <Navbar />
            </div>

            <div>
                <main className="min-h-screen mt-3 bg-white px-4  sm:px-6 sm:py-16 lg:px-8">

                    <div className="mx-auto max-w-5xl">

                        <header className="mb-4 text-center sm:mb-14">
                            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-[#789b83]">
                                Rechtliche Informationen
                            </p>

                            <h1 className="text-3xl font-bold tracking-tight text-[#263746] sm:text-4xl lg:text-5xl">
                                Impressum
                            </h1>

                            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                                Angaben gemäß den gesetzlichen Informationspflichten.
                            </p>

                            <div className="mx-auto h-1 w-16 rounded-full bg-[#789b83]"></div>
                        </header>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#789b83]/10 text-[#789b83]">
                                    <svg xmlns="http://www.w3.org/2000/svg"
                                        width="26"
                                        height="26"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true">
                                        <path d="M3 21h18" />
                                        <path d="M5 21V7l8-4v18" />
                                        <path d="M19 21V11l-6-4" />
                                        <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
                                    </svg>
                                </div>

                                <h2 className="mb-4 text-xl font-semibold text-[#263746]">
                                    Angaben zum Betreiber
                                </h2>

                                <address className="not-italic text-sm leading-7 text-slate-600 sm:text-base">
                                    <span className="font-medium text-[#263746]">
                                        Gärtnerei Leitner
                                    </span>
                                    <br />
                                    Musterstraße 12

                                    1110 Wien, Österreich
                                </address>
                            </section>


                            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#789b83]/10 text-[#789b83]">
                                    <svg xmlns="http://www.w3.org/2000/svg"
                                        width="26"
                                        height="26"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true">
                                        <rect x="3" y="5" width="18" height="14" rx="2" />
                                        <path d="m3 7 9 6 9-6" />
                                    </svg>
                                </div>

                                <h2 className="mb-5 text-xl font-semibold text-[#263746]">
                                    Kontakt
                                </h2>

                                <div className="space-y-5">

                                    <div className="flex items-start gap-3">
                                        <svg xmlns="http://www.w3.org/2000/svg"
                                            className="mt-1 shrink-0 text-[#789b83]"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                            strokeLinecap="round"

                                            strokeLinejoin="round"
                                            aria-hidden="true">
                                            <rect x="3" y="5" width="18" height="14" rx="2" />
                                            <path d="m3 7 9 6 9-6" />
                                        </svg>

                                        <div className="min-w-0">
                                            <p className="font-semibold text-[#263746]">E-Mail</p>
                                            <a href="mailto:hallo@beispiel.at"
                                                className="break-all text-sm text-slate-500 transition-colors hover:text-[#789b83] sm:text-base">
                                                hallo@beispiel.at
                                            </a>
                                        </div>
                                    </div>


                                    <div className="flex items-start gap-3">
                                        <svg xmlns="http://www.w3.org/2000/svg"
                                            className="mt-1 shrink-0 text-[#789b83]"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true">
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2
                                     19.79 19.79 0 0 1-8.63-3.07
                                     19.5 19.5 0 0 1-6-6
                                     19.79 19.79 0 0 1-3.07-8.67
                                     A2 2 0 0 1 4.11 2h3
                                     a2 2 0 0 1 2 1.72
                                     c.12.96.36 1.9.7 2.79
                                     a2 2 0 0 1-.45 2.11L8.09 9.91
                                     a16 16 0 0 0 6 6l1.27-1.27
                                     a2 2 0 0 1 2.11-.45
                                     c.89.34 1.83.58 2.79.7
                                     A2 2 0 0 1 22 16.92z"/>
                                        </svg>

                                        <div>
                                            <p className="font-semibold text-[#263746]">Telefon</p>
                                            <a href="tel:+43123456789"
                                                className="text-sm text-slate-500 transition-colors hover:text-[#789b83] sm:text-base">
                                                +43 123 456 789
                                            </a>
                                        </div>
                                    </div>

                                </div>
                            </section>



                            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2 sm:p-8">
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#789b83]/10 text-[#789b83]">
                                    <svg xmlns="http://www.w3.org/2000/svg"
                                        width="26"
                                        height="26"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true">
                                        <circle cx="12" cy="12" r="10" />
                                        <path d="M12 16v-4" />
                                        <path d="M12 8h.01" />
                                    </svg>
                                </div>

                                <h2 className="mb-3 text-xl font-semibold text-[#263746]">
                                    Hinweis zur Website
                                </h2>

                                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                                    Diese Website ist ein nicht-kommerzielles Testprojekt für mein Portfolio.
                                    Die dargestellten Inhalte und Funktionen dienen ausschließlich
                                    Demonstrations- und Entwicklungszwecken.
                                </p>
                            </section>


                            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2 sm:p-8">
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#789b83]/10 text-[#789b83]">
                                    <svg xmlns="http://www.w3.org/2000/svg"
                                        width="26"
                                        height="26"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                        <path d="M14 2v6h6" />
                                        <path d="M8 13h8" />
                                        <path d="M8 17h8" />
                                    </svg>
                                </div>

                                <h2 className="mb-3 text-xl font-semibold text-[#263746]">
                                    Weitere Angaben
                                </h2>

                                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                                    Weitere gesetzlich erforderliche Angaben werden entsprechend
                                    den für dieses Projekt geltenden Bestimmungen ergänzt.
                                </p>
                            </section>

                        </div>


                        <p className="mt-10 text-center text-xs text-slate-400 sm:mt-12 sm:text-sm">
                            Stand: Oktober 2026
                        </p>

                    </div>

                </main>

            </div>
            <div>
                <Footer />
            </div>
        </div>
    )
}