import { useState } from "react";
import { TextField } from "@mui/material";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { apiConfig } from "../config";

export default function NewCustomer({ setUserLogedIn, setStatus }) {



    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        plz: "",
        city: "",
        country: "",
        phone: "",
        password: "",
        repeatPassword: "",
        privacy: false,
        newsletter: false,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCheckboxChange = (e) => {
        const { name, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: checked,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.repeatPassword) { setMessage("Die Passwörter stimmen nicht überein."); return; }

        setLoading(true);
        setMessage("");

        try {
            const res = await fetch(`${apiConfig.BASE_URL}${apiConfig.endpoints.regAccount}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                setMessage(data.message || "Das Konto konnte nicht erstellt werden.");
                return;
            }



            localStorage.setItem("token", data.token);
            console.log("finished")
            setUserLogedIn(true);
            setStatus("Review");
        } catch (error) {
            console.error(error);
            setMessage("Verbindung zum Server konnte nicht hergestellt werden.");
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="w-full border rounded-lg border-black h-full">
            <div className="pl-5 pt-3">
                <h1 className="text-2xl">Neues Kundenkonto</h1>
                <p className="text-sm">Gib deine Daten ein</p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col justify-center items-center gap-2 mt-3"
            >
                <div className="flex gap-2">
                    <TextField
                        label="Vorname"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        size="small"
                        sx={{ width: "8.5rem" }}
                        required
                    />

                    <TextField
                        label="Nachname"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        size="small"
                        sx={{ width: "8.5rem" }}
                        required
                    />
                </div>

                <TextField
                    label="E-Mail-Adresse"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    size="small"
                    sx={{ width: "17.5rem" }}
                    required
                />

                <TextField
                    label="Straße und Hausnummer"
                    name="street"
                    value={formData.street}
                    onChange={handleChange}
                    size="small"
                    sx={{ width: "17.5rem" }}
                    required
                />

                <div className="flex gap-2">
                    <TextField
                        label="PLZ"
                        name="plz"
                        value={formData.plz}
                        onChange={handleChange}
                        size="small"
                        sx={{ width: "8.5rem" }}
                        required
                    />

                    <TextField
                        label="Ort"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        size="small"
                        sx={{ width: "8.5rem" }}
                        required
                    />
                </div>

                <TextField
                    label="Land"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    size="small"
                    sx={{ width: "17.5rem" }}
                    required
                />

                <TextField
                    label="Telefon (optional)"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    size="small"
                    sx={{ width: "17.5rem" }}
                />

                <TextField
                    label="Passwort"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    size="small"
                    sx={{ width: "17.5rem" }}
                    required
                />

                <TextField
                    label="Passwort wiederholen"
                    name="repeatPassword"
                    type="password"
                    value={formData.repeatPassword}
                    onChange={handleChange}
                    size="small"
                    sx={{ width: "17.5rem" }}
                    required
                />

                <FormControlLabel
                    control={
                        <Checkbox
                            name="privacy"
                            checked={formData.privacy}
                            onChange={handleCheckboxChange}
                            required
                        />
                    }
                    label={
                        <span className="text-sm">
                            Ich akzeptiere die Datenschutzerklärung
                        </span>
                    }
                />

                <FormControlLabel
                    control={
                        <Checkbox
                            name="newsletter"
                            checked={formData.newsletter}
                            onChange={handleCheckboxChange}
                        />
                    }
                    label={
                        <span className="text-sm">
                            Newsletter abonnieren
                        </span>
                    }
                />

                {message && (
                    <p className="text-sm text-red-500">{message}</p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-red-500 text-white px-4 py-2 rounded w-[17.5rem] flex items-center justify-center"
                >
                    {loading ? (
                        <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-4 h-4"></span>
                    ) : (
                        "Regestieren und zur Bestellübersicht "
                    )}
                </button>
            </form>
        </div>
    );
}
