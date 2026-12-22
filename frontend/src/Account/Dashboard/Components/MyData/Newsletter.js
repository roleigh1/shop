import { Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { apiFetch } from "../../../../Auth/authApi";
import { apiConfig } from "../../../../config";

export default function NewsletterCard() {
    const [newsletterStatus, setNewsletterStatus] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getNewsletterInfos = async () => {
            try {
                const data = await apiFetch(
                    `${apiConfig.BASE_URL}${apiConfig.endpoints.newsletterGetInfo}`
                );

                setNewsletterStatus(data.newsletter);
            } catch (error) {
                console.error("Fehler beim Laden:", error);
            } finally {
                setLoading(false);
            }
        };

        getNewsletterInfos();
        console.log(newsletterStatus)
    }, []);

    const handleToggleNewsletter = async () => {
        const newStatus = newsletterStatus === 1 ? 0 : 1;

        setNewsletterStatus(newStatus);

        try {
            await apiFetch(
                `${apiConfig.BASE_URL}${apiConfig.endpoints.newsletterPostUpdate}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        newsletterStatus: newStatus,
                    }),
                }
            );
        } catch (error) {
            console.error("Newsletter konnte nicht aktualisiert werden:", error);

            setNewsletterStatus(newsletterStatus);
        }
    };

    return (
        <section className="rounded-2xl border border-zinc-200 bg-white p-8">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center ">
                        <Mail className="text-[#6BA539]" />
                    </div>

                    <div>
                        <h2 className="text-xl font-semibold">
                            Newsletter
                        </h2>

                        <p className="text-sm text-zinc-500 ">
                            Erhalten Sie Angebote, saisonale Aktionen und
                            Gartentipps bequem per E-Mail.
                        </p>
                    </div>
                </div>


                <button
                    type="button"

                    onClick={handleToggleNewsletter}
                    className={`relative w-14 h-8 rounded-full transition-colors ml-3 duration-300 ${newsletterStatus === 1
                        ? "bg-green-500"
                        : "bg-gray-300"
                        } ${loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
                    aria-label="Newsletter umschalten"
                >
                    <span
                        className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 ${newsletterStatus === 1 ? "left-7" : "left-1"
                            }`}
                    />
                </button>
            </div>
        </section>
    );
}