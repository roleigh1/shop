import { apiConfig } from "../config";
import { TextField } from "@mui/material";
import { useState } from "react";

export default function NewsletterBanner() {
    const [message, setMessage] = useState({
        state: false,
        text: "",
        type: ""
    });

    const [mailAdress, setMailAdress] = useState("");

    const newsletteRegistration = async (e) => {
        e.preventDefault();
        try {
            const request = await fetch(`${apiConfig.BASE_URL}${apiConfig.endpoints.regNewsletter}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    mail: mailAdress
                }),
            });

            const data = await request.json();
            if (request.ok) {
                setMessage({
                    state: true,
                    text: data.message,
                    type: "success"
                });

                setMailAdress("");

                setTimeout(() => {
                    setMessage({
                        state: false,
                        text: "",
                        type: ""
                    });
                }, 5000);

                return;
            }

            if (request.status === 400) {
                setMessage({
                    state: true,
                    text: data.message,
                    type: "error"
                });
                setTimeout(() => {
                    setMessage({
                        state: false,
                        text: "",
                        type: ""
                    });
                }, 5000);
                return;
            }

            if (request.status === 409) {
                setMessage({
                    state: true,
                    text: data.message,
                    type: "error"
                });
                setTimeout(() => {
                    setMessage({
                        state: false,
                        text: "",
                        type: ""
                    });
                }, 5000);
                return;
            }


            setMessage({
                state: true,
                text: "Bei der Anmeldung zum Newsletter ist ein Fehler aufgetreten.",
                type: "error"
            });

            setTimeout(() => {
                setMessage({
                    state: false,
                    text: "",
                    type: ""
                });
            }, 5000);
        } catch (error) {
            console.error("Error Newsletter", error);

            setMessage({
                state: true,
                text: "Bei der Anmeldung zum Newsletter ist ein Fehler aufgetreten.",
                type: "error"
            });
            setTimeout(() => {
                setMessage({
                    state: false,
                    text: "",
                    type: ""
                });
            }, 5000);
        }
    };

    return (
        <div className="w-full flex flex-col justify-center items-center pb-5 pt-6 bg-[oklch(96.7%_0.001_286.375)] mt-10 mb-5">

            <h2>
                Rabatt sichern
            </h2>

            <p>
                Jetzt Newsletter abonnieren und  {" "}
                <span className="text-green-500 font-semibold">10% </span>auf deinen nächsten Einkauf sparen.
            </p>

            {/* Feste Höhe für Message/Form */}
            <div className="h-[60px] flex items-center justify-center mt-1">
                {message.state ? (
                    <div
                        className={`rounded-xl p-3 text-sm ${message.type === "success"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                            }`}
                    >
                        {message.text}
                    </div>
                ) : (
                    <div className="flex flex-row items-center justify-center">
                        <form onSubmit={newsletteRegistration}>
                            <TextField
                                onChange={(e) => setMailAdress(e.target.value)}
                                size="small"
                                label="Email-Adresse"
                                type='email'
                                name='Email'
                                required
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: "5px",
                                        "& fieldset": {
                                            borderTopRightRadius: "0px",
                                            borderBottomRightRadius: "0px",
                                        },
                                    },
                                    "& .MuiInputBase-root": {
                                        width: {
                                            xs: 180,
                                            md: 200,
                                        },
                                    },
                                }}
                            />

                            <button
                                type="submit"
                                className="bg-gray-700 text-white text-xl w-[10rem] h-[2.5rem] rounded-r-md hover:bg-gray-600"
                            >
                                Anmelden
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div >
    );
}

