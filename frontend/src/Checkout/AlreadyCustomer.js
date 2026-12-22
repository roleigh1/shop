import { TextField } from "@mui/material";
import { useState } from "react";
import { apiConfig } from "../config";
import { Link } from "react-router-dom";
export default function AlreadyCustomer({ setUserLogedIn, setStatus, setGuest }) {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {
            const res = await fetch(`${apiConfig.BASE_URL}${apiConfig.endpoints.profileLogin}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                switch (res.status) {
                    case 400:
                        setMessage(data.message || "Bitte fülle alle felder aus.");
                        break;

                    case 401:
                        setMessage(data.message || "Falsches Passwort.");
                        break;

                    case 404:
                        setMessage(
                            data.message ||
                            "Für diese Email adresse konnte kein Account gefunden werden."
                        );
                        break;

                    case 500:
                        setMessage(
                            "Server error. Bitte versuche es Später erneut."
                        );
                        break;

                    default:
                        setMessage(data.message || "Login fehlgeschlagen.");
                }

                return;
            }


            localStorage.setItem("token", data.token);
            setUserLogedIn(true);
            setStatus("Review");

        } catch (error) {
            console.error(error);

            setMessage(
                "Es ist nicht möglich sich mit den Server zu verbinden. Überprüfe deine Internet verbindung."
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="w-full ">
            <div className="w-full border rounded-lg border-black h-full 
             ">
                <div className="flex flex-col ">
                    <div className="flex flex-col ">
                        <div className="flex flex-row gap-1 pl-5 pt-3">
                            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 1024 1024"><path fill="#000000" d="M511.728 64c108.672 0 223.92 91.534 223.92 159.854v159.92c0 61.552-25.6 179.312-94.256 233.376a63.99 63.99 0 0 0-23.968 57.809c2.624 22.16 16.592 41.312 36.848 50.625l278.496 132.064c2.176.992 26.688 5.104 26.688 39.344l.032 62.464L64 959.504V894.56c0-25.44 19.088-33.425 26.72-36.945l281.023-132.624c20.16-9.248 34.065-28.32 36.769-50.32c2.72-22-6.16-43.84-23.456-57.712c-66.48-53.376-97.456-170.704-97.456-233.185v-159.92C287.615 157.007 404.016 64 511.728 64zm0-64.002c-141.312 0-288.127 117.938-288.127 223.857v159.92c0 69.872 31.888 211.248 121.392 283.088l-281.04 132.64S.001 827.999.001 863.471v96.032c0 35.344 28.64 63.968 63.951 63.968h895.552c35.344 0 63.968-28.624 63.968-63.968v-96.032c0-37.6-63.968-63.968-63.968-63.968L681.008 667.439c88.656-69.776 118.656-206.849 118.656-283.665v-159.92c0-105.92-146.64-223.855-287.936-223.855z" /></svg>
                            <h1 className="text-xl">Du hast einen Account</h1>
                        </div>

                        <p className="text-xs pl-[3rem]">
                            Gib deine Zugangsdaten ein.
                        </p>
                    </div>
                    <div className="flex justify-center items-center flex-col gap-2 ">
                        <form
                            onSubmit={handleSubmit}
                            className="w-[15rem] lg:w-[25rem] flex flex-col gap-2 justify-center items-center"

                        >
                            <TextField
                                label="Email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                size="small"
                            />

                            <TextField
                                label="Password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                size="small"
                            />

                            <Link to="/PasswordForgotten" className="underline text-gray-600 hover:text-gray-600  cursor-pointer">
                                Passwort vergessen?
                            </Link>


                            <button
                                type="submit"
                                className="rounded bg-gray-700 px-6 py-1 text-white text-sm- w-[9rem] h-[2rem] hover:bg-gray-600 mt-3"
                            >
                                {loading ? "Anmelden..." : "Anmelden"}
                            </button>
                        </form>

                    </div>

                    <div className="w-full flex justify-center flex-col items-center">
                        <div className="flex flex-col">
                            <hr />
                            <span className="text-xs">Du hast kein Kundenkonto?</span>
                            <hr />
                        </div>

                    </div>
                </div>
                <div className="flex justify-center pb-4 ">

                    <button
                        onClick={() => setGuest(true)}
                        className="rounded bg-gray-100 px-6 py-1  text-black text-sm  h-[2rem] hover:bg-gray-600 hover:!text-white mt-3"
                    >
                        Als Gast fortfahren
                    </button>
                </div>
            </div>

        </div >
    );
}
