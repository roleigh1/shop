
import { TextField } from "@mui/material";

export default function Guest({ guestData, setGuestData, setUserLogedIn, setGuest }) {

    const handleChange = (e) => {
        const { name, value } = e.target;

        setGuestData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setUserLogedIn(true);
        setGuest(false);
        console.log("gogo");
    };

    return (
        <div className="w-full mx-auto border rounded-xl shadow-sm p-4 bg-white">

            {/* HEADER */}
            <h2 className="text-sm font-semibold">
                Als Gast bestellen
            </h2>

            <p className="text-xs text-gray-500 mb-4">
                Gib deine Lieferdaten ein, um fortzufahren
            </p>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3"
            >

                {/* NAME */}
                <div className="flex gap-2">
                    <TextField
                        label="Vorname"
                        name="firstName"
                        value={guestData.firstName}
                        onChange={handleChange}
                        size="small"
                        fullWidth
                        required
                    />

                    <TextField
                        label="Nachname"
                        name="lastName"
                        value={guestData.lastName}
                        onChange={handleChange}
                        size="small"
                        fullWidth
                        required
                    />
                </div>

                {/* EMAIL */}
                <TextField
                    label="E-Mail-Adresse"
                    name="email"
                    value={guestData.email}
                    onChange={handleChange}
                    size="small"
                    fullWidth
                    required
                />

                {/* STREET */}
                <TextField
                    label="Straße und Hausnummer"
                    name="street"
                    value={guestData.street}
                    onChange={handleChange}
                    size="small"
                    fullWidth
                    required
                />

                {/* ZIP + CITY */}
                <div className="flex gap-2">
                    <TextField
                        label="PLZ"
                        name="plz"
                        value={guestData.plz}
                        onChange={handleChange}
                        size="small"
                        fullWidth
                        required
                    />

                    <TextField
                        label="Ort"
                        name="city"
                        value={guestData.city}
                        onChange={handleChange}
                        size="small"
                        fullWidth
                        required
                    />
                </div>

                {/* COUNTRY */}
                <TextField
                    label="Land"
                    name="country"
                    value={guestData.country}
                    onChange={handleChange}
                    size="small"
                    fullWidth
                    required
                />

                {/* PHONE */}
                <TextField
                    label="Telefon (optional)"
                    name="phone"
                    value={guestData.phone}
                    onChange={handleChange}
                    size="small"
                    fullWidth
                />

                {/* BUTTON */}
                <button
                    type="submit"
                    className="mt-2 bg-black hover:bg-gray-800 text-white py-2 rounded-md text-sm font-medium"
                >
                    Weiter zur Bestellübersicht
                </button>

                <p className="text-[11px] text-gray-400 text-center">
                    Du kannst deine Bestellung vor der Zahlung noch einmal überprüfen.
                </p>

            </form>
        </div>
    );
}

