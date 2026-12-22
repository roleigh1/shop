import { useCart } from "../CartContext";
import { useEffect, useState } from "react";
import { apiFetch } from "../Auth/authApi";
import { apiConfig } from "../config";

export default function UserLogedInOrder({
    loginToken,
    guestData,
    setStatus,
    voucherApplied,
    token,
    setVoucherEmail
}) {
    const { cart, totalValue } = useCart();
    const { BASE_URL, endpoints } = apiConfig;

    const [profile, setProfile] = useState({});
    const [editingAddress, setEditingAddress] = useState(false);

    useEffect(() => {
        const load = async () => {
            setStatus("Review");

            try {
                if (loginToken) {
                    const data = await apiFetch("/api/profile");
                    setProfile(data.user);
                } else {
                    setProfile(guestData);
                }
            } catch (err) {
                console.error(err);
            }
        };

        load();
    }, [loginToken]);
    useEffect(() => {
        if (token) {
            setVoucherEmail({
                state: true,
                adress: profile.email
            })
        } else {
            setVoucherEmail({
                state: false,
                adress: ""
            })
        }
    }, [token, profile.email, setVoucherEmail])
    if (!profile) {
        return (
            <div className="p-4 text-sm text-gray-500">
                Loading checkout...
            </div>
        );
    }

    const handleCheckout = async (event) => {
        event.preventDefault();

        try {
            const response = await fetch(
                `${BASE_URL}${endpoints.checkout}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        cart,
                        profile,
                        ...(loginToken && { token: loginToken }),
                        ...(voucherApplied?.stateValid && {
                            voucherToken: token
                        })
                    }),
                }
            );

            const data = await response.json();

            if (data.url) {
                window.location.href = data.url;
                if (token) {
                    localStorage.removeItem("voucherToken");
                }
            }
        } catch (error) {
            console.error("Checkout error:", error);
        }
    };

    return (

        <div className="max-w-3xl mx-auto bg-white border rounded-lg shadow-sm p-3">

            <h2 className="text-sm font-semibold">
                Bestellung überprüfen
            </h2>

            <p className="text-xs text-gray-500 mb-2">
                Bitte überprüfe deine Angaben, bevor du deine Bestellung abschließt.
            </p>

            <Section
                title="Lieferadresse"
                onEdit={() => setEditingAddress(prev => !prev)}
            >
                {editingAddress ? (
                    <div className="space-y-2">

                        <input
                            className="w-full border rounded px-2 py-1 text-sm"
                            value={profile.firstName || ""}
                            onChange={(e) =>
                                setProfile({
                                    ...profile,
                                    firstName: e.target.value
                                })
                            }
                            placeholder="Vorname"
                        />

                        <input
                            className="w-full border rounded px-2 py-1 text-sm"
                            value={profile.lastName || ""}
                            onChange={(e) =>
                                setProfile({
                                    ...profile,
                                    lastName: e.target.value
                                })
                            }
                            placeholder="Nachname"
                        />

                        <input
                            className="w-full border rounded px-2 py-1 text-sm"
                            value={profile.street || ""}
                            onChange={(e) =>
                                setProfile({
                                    ...profile,
                                    street: e.target.value
                                })
                            }
                            placeholder="Straße und Hausnummer"
                        />

                        <div className="grid grid-cols-2 gap-2">
                            <input
                                className="border rounded px-2 py-1 text-sm"
                                value={profile.plz || ""}
                                onChange={(e) =>
                                    setProfile({
                                        ...profile,
                                        plz: e.target.value
                                    })
                                }
                                placeholder="Postleitzahl"
                            />

                            <input
                                className="border rounded px-2 py-1 text-sm"
                                value={profile.city || ""}
                                onChange={(e) =>
                                    setProfile({
                                        ...profile,
                                        city: e.target.value
                                    })
                                }
                                placeholder="Ort"
                            />
                        </div>

                        <input
                            className="w-full border rounded px-2 py-1 text-sm"
                            value={profile.country || ""}
                            onChange={(e) =>
                                setProfile({
                                    ...profile,
                                    country: e.target.value
                                })
                            }
                            placeholder="Land"
                        />

                        <input
                            className="w-full border rounded px-2 py-1 text-sm"
                            value={profile.phone || ""}
                            onChange={(e) =>
                                setProfile({
                                    ...profile,
                                    phone: e.target.value
                                })
                            }
                            placeholder="Telefonnummer"
                        />

                        <button
                            onClick={() => setEditingAddress(false)}
                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
                        >
                            Adresse speichern
                        </button>
                    </div>
                ) : (
                    <InfoBox>
                        <p>{profile.firstName} {profile.lastName}</p>
                        <p>{profile.street}</p>
                        <p>{profile.plz} {profile.city}</p>
                        <p>{profile.country}</p>
                        <p>{profile.phone}</p>
                        <p>{profile.email}</p>
                    </InfoBox>
                )}
            </Section>

            <Section title="Versandart">
                <div className="flex items-center gap-2">

                    {/* Österreichische Post Logo */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="35" height="25" className="mb-3" viewBox="0 0 46.986 29.979">
                        <path fill="#ffcb01" d="M0 0h46.986v29.979H0z" />
                        <g fill="#d80613">
                            <path d="M8.731 11.413L7.276 13.39h7.93c.401 0 .396.151.2.418-.199.27-.532.737-.735 1.012-.103.139-.289.392.327.392h3.243l.961-1.306c.596-.809.052-2.492-2.079-2.492l-8.392-.001z" />
                            <path d="M6.687 17.854l2.923-3.972h3.627c.401 0 .396.152.2.418l-.74 1.008c-.103.139-.289.392.327.392h4.858c-.403.554-1.715 2.154-4.067 2.154H6.687zM23.425 15.699l-1.585 2.155h-4.181l1.585-2.155zM29.829 15.211H19.604l2.796-3.798h4.179l-1.602 2.178h1.865l1.604-2.178h4.179zM29.47 15.699l-1.585 2.155h-4.179l1.585-2.155zM.722 16.549H6.88l-.336.457H.722zM.722 15.699h6.784l-.337.457H.722zM.722 17.399h5.533l-.335.455H.722zM46.265 17.006h-6.136l.337-.457h5.799zM46.265 17.854h-6.759l.334-.455h6.425zM41.091 15.699h5.174v.458h-5.51zM38.413 11.413l-2.796 3.798h-4.429l2.798-3.798zM30.83 15.699s-.305.418-.454.618c-.524.71-.061 1.536 1.652 1.536h6.712l1.585-2.154H30.83z" />
                        </g>
                    </svg>

                    <p className="text-sm text-gray-700">
                        Standardversand (2–5 Werktage)
                    </p>
                </div>
            </Section>

            {/* ZAHLUNGSMETHODE */}
            <Section title="Zahlungsmethode">
                <div className="flex items-center gap-2">

                    <svg className="mb-3" xmlns="http://www.w3.org/2000/svg" width="40" height="32" viewBox="0 0 512 214">
                        <path fill="#635BFF" d="M512 110.08c0-36.409-17.636-65.138-51.342-65.138c-33.85 0-54.33 28.73-54.33 64.854c0 42.808 24.179 64.426 58.88 64.426c16.925 0 29.725-3.84 39.396-9.244v-28.445c-9.67 4.836-20.764 7.823-34.844 7.823c-13.796 0-26.027-4.836-27.591-21.618h69.547c0-1.85.284-9.245.284-12.658m-70.258-13.511c0-16.071 9.814-22.756 18.774-22.756c8.675 0 17.92 6.685 17.92 22.756zm-90.31-51.627c-13.939 0-22.899 6.542-27.876 11.094l-1.85-8.818h-31.288v165.83l35.555-7.537l.143-40.249c5.12 3.698 12.657 8.96 25.173 8.96c25.458 0 48.64-20.48 48.64-65.564c-.142-41.245-23.609-63.716-48.498-63.716m-8.534 97.991c-8.391 0-13.37-2.986-16.782-6.684l-.143-52.765c3.698-4.124 8.818-6.968 16.925-6.968c12.942 0 21.902 14.506 21.902 33.137c0 19.058-8.818 33.28-21.902 33.28M241.493 36.551l35.698-7.68V0l-35.698 7.538zm0 10.809h35.698v124.444h-35.698zm-38.257 10.524L200.96 47.36h-30.72v124.444h35.556V87.467c8.39-10.951 22.613-8.96 27.022-7.396V47.36c-4.551-1.707-21.191-4.836-29.582 10.524m-71.112-41.386l-34.702 7.395l-.142 113.92c0 21.05 15.787 36.551 36.836 36.551c11.662 0 20.195-2.133 24.888-4.693V140.8c-4.55 1.849-27.022 8.391-27.022-12.658V77.653h27.022V47.36h-27.022zM35.982 83.484c0-5.546 4.551-7.68 12.09-7.68c10.808 0 24.461 3.272 35.27 9.103V51.484c-11.804-4.693-23.466-6.542-35.27-6.542C19.2 44.942 0 60.018 0 85.192c0 39.252 54.044 32.995 54.044 49.92c0 6.541-5.688 8.675-13.653 8.675c-11.804 0-26.88-4.836-38.827-11.378v33.849c13.227 5.689 26.596 8.106 38.827 8.106c29.582 0 49.92-14.648 49.92-40.106c-.142-42.382-54.329-34.845-54.329-50.774" />
                    </svg>

                    <p className="text-xs text-gray-500">
                        Kreditkarte, Apple Pay und Google Pay werden unterstützt.
                    </p>
                </div>
            </Section>

            <Section title="Deine Bestellung">
                <div className="space-y-2">
                    {cart.map((item) => (
                        <div key={item.name} className="flex justify-between text-sm">

                            <div className="flex items-center gap-2">
                                <img
                                    src={item.image || "https://via.placeholder.com/40"}
                                    className="w-8 h-8 rounded"
                                    alt={item.name}
                                />
                                <span>{item.name}</span>
                            </div>

                            <div className="text-xs text-gray-600">
                                {item.price} € x {item.quantity}
                            </div>

                        </div>
                    ))}
                </div>
            </Section>

            <div className="border-t pt-2 mt-3 text-sm">
                <div className="flex justify-between">
                    <span>Zwischensumme</span>
                    <span>
                        {voucherApplied.state ? voucherApplied.newTotal : totalValue} €
                    </span>
                </div>

                <div className="flex justify-between">
                    <span>Versandkosten</span>
                    <span>4,90 €</span>
                </div>

                <div className="flex justify-between font-semibold mt-1">
                    <span>Gesamtbetrag</span>
                    <span>
                        {voucherApplied.state
                            ? (Number(voucherApplied.newTotal) + 4.9).toFixed(2)
                            : (Number(totalValue) + 4.9).toFixed(2)} €
                    </span>
                </div>
            </div>

            <button
                onClick={handleCheckout}
                className="w-full mt-3 bg-red-600 hover:bg-red-700 text-white py-2 rounded"
            >
                Jetzt kostenpflichtig bestellen
            </button>

        </div>

    );
}


function Section({ title, children, onEdit }) {
    return (
        <div className="border-b py-2">
            <div className="flex justify-between mb-1">
                <h3 className="font-semibold text-sm">{title}</h3>
                {onEdit && (
                    <button
                        onClick={onEdit}
                        className="text-green-600 text-xs"
                    >
                        Edit
                    </button>
                )}
            </div>
            {children}
        </div>
    );
}

function InfoBox({ children }) {
    return (
        <div className="text-xs text-gray-700 space-y-0.5">
            {children}
        </div>
    );
}