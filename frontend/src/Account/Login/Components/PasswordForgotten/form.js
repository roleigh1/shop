import { useState } from "react";
import { TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
    KeyRound, CircleAlert, CircleCheck
} from "lucide-react";
import { apiConfig } from "../../../../config";

export default function ForgotPasswordForm() {
    const [message, setMessage] = useState({
        state: false,
        text: "",
        type: ""
    });
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const req = await fetch(`${apiConfig.BASE_URL}${apiConfig.endpoints.passwordReset}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    mail: email
                }),


            });

            const data = await req.json();
            if (req.ok) {
                setMessage({
                    state: true,
                    text: data.message,
                    type: "success"
                });
                setTimeout(() => {
                    setMessage({
                        state: false,
                        text: "",
                        type: ""
                    });
                    navigate("/Login");
                }, 5000)


            } else {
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
                }, 5000)
            }

        } catch (error) {

            console.error(error);

            setMessage({
                state: true,
                text: "Beim Zurücksetzen deines Passworts ist leider ein Fehler aufgetreten. Bitte versuche es später erneut.",
                type: "error"
            });
        }
    };

    return (
        <div className=" flex flex-col">


            <main className="flex-1">

                <div className="flex flex-col items-center mt-8 justify-center">


                    <div className="text-center ">
                        <div className="flex flex-row items-center justify-center gap-2 mt-4">
                            <KeyRound
                                size={24}
                                className="shrink-0 relative top-[10px] lg:top-[-5px]"
                            />

                            <h1 className="text-xl text-center">
                                Passwort zurücksetzen
                            </h1>
                        </div>

                        <p className="mt-3 ">
                            Gib deine E-Mail-Adresse ein, mit der du dein Kundenkonto registriert hast. Wir senden dir anschließend einen Link per E-Mail, über den du dein Passwort sicher zurücksetzen und ein neues Passwort festlegen kannst.

                        </p>

                    </div>

                    {message.type === "error" ? (
                        <div
                            className={`rounded-xl p-3 text-sm bg-red-100 text-red-700 ${message.state ? "flex" : "hidden "} flex flex-row gap-1 `}
                        >
                            <span ><CircleAlert color="#b91c1c" /></span>
                            <span>{message.text}</span>
                        </div>
                    ) : message.type === "success" ? (
                        <div
                            className={`rounded-xl p-3 text-sm bg-green-100 text-green-700 ${message.state ? "flex" : "hidden "} flex flex-row gap-1 `}
                        >
                            <span ><CircleCheck color="#15803d" /></span>
                            <span>{message.text}</span>
                        </div>
                    ) : null}

                    <form
                        onSubmit={handleSubmit}
                        className="w-[20rem] flex flex-col mt-3"
                    >

                        <TextField
                            name="email"
                            type="email"
                            label="E-Mail-Adresse"
                            size="small"
                            required
                            fullWidth
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <button
                            type="submit"
                            className="rounded bg-gray-700  text-white text-xl w-full h-[2.5rem] hover:bg-gray-600 mt-3"
                        >
                            Link anfordern
                        </button>

                    </form>


                    <div className="w-ffull border-t border-b border-[#d5d5d5] mt-3">

                        <button
                            type="button"
                            onClick={() => navigate("/Login")}
                            className="
                                w-full
                                py-2
                                text-sm
                                text-[#899499]
                                hover:text-[#3f4859]
                                transition
                            "
                        >
                            Zurück zum Login
                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}