
import { useMessage } from "../../../../Context";
import { useEffect, useState } from "react";
import { TextField } from "@mui/material";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { useNavigate } from "react-router-dom";
import { UserPlus,CircleAlert } from "lucide-react";
import { apiConfig } from "../../../../config";
export default function FormReg() {
    const navigate = useNavigate();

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

    const [loading, setLoading] = useState(false);
    const { message, setMessage } = useMessage();
 

    useEffect(() => {
        if (formData.password || formData.repeatPassword) {
            setMessage("");
        }
    }, [formData.password, formData.repeatPassword]);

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

        if (formData.password !== formData.repeatPassword) {
            setMessage("Die Passwörter stimmen nicht überein.");
            return;
        }

        if (!formData.privacy) {
            setMessage("Bitte akzeptiere die Datenschutzerklärung.");
            return;
        }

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
                setMessage(data.message || "Die Registrierung ist fehlgeschlagen.");

                setTimeout(() => {
                    setMessage("")
                },5000 )
                return;
            }

            setMessage("Dein Konto wurde erfolgreich erstellt!");

            navigate("/login");

        } catch (error) {
            setMessage("Der Server ist momentan nicht erreichbar. Bitte versuche es später erneut.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col justify-center items-center mt-2">
            <div className="flex flex-row gap-2">
                <UserPlus className="mt-[3px]" />
                <h1 className="text-2xl font-semibold">Konto erstellen</h1>
            </div>


            <p className="text-sm mb-4">
                Erstelle dein Kundenkonto und speichere deine Daten für zukünftige Bestellungen.
            </p>

            <form
                onSubmit={handleSubmit}
                className="lg:w-[50vw] w-[80vw] flex flex-col gap-4"
            >

                <div className="flex flex-row gap-2">
                    <TextField
                        size="small"
                        label="Vorname"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="flex-1"
                        required
                    />

                    <TextField
                        size="small"
                        label="Nachname"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="flex-1"
                        required
                    />
                </div>


                <TextField
                    size="small"
                    label="E-Mail-Adresse"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />


                <TextField
                    size="small"
                    label="Straße und Hausnummer"
                    name="street"
                    value={formData.street}
                    onChange={handleChange}
                    required
                />

                <div className="flex flex-row gap-2">
                    <TextField
                        size="small"
                        label="PLZ"
                        name="plz"
                        value={formData.plz}
                        onChange={handleChange}
                        className="flex-1"
                        required
                    />

                    <TextField
                        size="small"
                        label="Ort"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="flex-1"
                        required
                    />
                </div>

                <TextField
                    size="small"
                    label="Land"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                />

                <TextField
                    size="small"
                    label="Telefon (optional)"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                />

                {/* PASSWORD */}
                <div className="flex flex-row gap-2">
                    <TextField
                        size="small"
                        label="Passwort"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="flex-1"
                        required
                    />

                    <TextField
                        size="small"
                        label="Passwort wiederholen"
                        name="repeatPassword"
                        type="password"
                        value={formData.repeatPassword}
                        onChange={handleChange}
                        className="flex-1"
                        required
                    />
                </div>

         

                <FormControlLabel
                    required
                    control={
                        <Checkbox
                            name="privacy"
                            checked={formData.privacy}
                            onChange={handleCheckboxChange}
                        />
                    }
                    label={
                        <span>
                            Ich akzeptiere die{" "}
                            <a href="/" className="underline">
                                Datenschutzerklärung
                            </a>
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
                        <span>
                            Newsletter abonnieren und{" "}
                            <span className="text-green-600 font-semibold">
                                10 % Rabatt
                            </span>{" "}
                            auf deinen gesamten Einkauf sichern.
                        </span>
                    }
                />

          
                      <div
                        className={`rounded-xl p-3 text-sm bg-red-100 text-red-700 ${message ? "flex" : "hidden "} flex flex-row gap-1 `}
                    >
                        <span><CircleAlert color="#b91c1c" /></span>
                        <span className="mt-[2px]">{message}</span>
                    </div>
      

                <button
                    type="submit"
                    disabled={loading}
                    className="rounded bg-gray-700 px-6 py-2 text-white text-xl w-full h-[3.5rem] hover:bg-gray-600"
                >
                    {loading ? "Wird erstellt..." : "Konto erstellen"}
                </button>
            </form>
        </div>
    );
}

