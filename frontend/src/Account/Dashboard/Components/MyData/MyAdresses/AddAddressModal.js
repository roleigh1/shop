import {
    X,
    MapPin,
    Truck,
    CreditCard,
    User,
    Home,
    Building2,
    Globe,
    Phone,
    Plus,
} from "lucide-react";
import { apiConfig } from "../../../../../config";
import { useState } from "react";
import { apiFetch } from "../../../../../Auth/authApi";


export default function AddAddressModal({ open, onClose, setMessage, getAddresses }) {

    const [newAddress, setNewAddress] = useState({
        firstName: "",
        lastName: "",
        street: "",
        plz: "",
        city: "",
        country: "",
        phone: "",
        type: "",
    });


    const handleChange = (e) => {
        setNewAddress(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };


    const addNewAddress = async () => {
        try {

            const response = await apiFetch(`${apiConfig.BASE_URL}${apiConfig.endpoints.addAdress}`,
                {
                    method: "POST",
                    body: JSON.stringify({ newAddress })
                }
            );

            if (response) {
                setMessage({
                    text: response.message || "Adresse erfolgreich hinzugefügt",
                    type: "success"
                });


                setTimeout(() => {
                    setMessage({
                        text: "",
                        type: ""
                    });
                }, 5000);
                await getAddresses()

                onClose();

            }
        } catch (error) {

            console.error("Error adding new Address", error);

            setMessage({
                text: "Fehler beim Hinzufügen der Adresse",
                type: "error"
            });
            setTimeout(() => {
                setMessage({
                    text: "",
                    type: ""
                });
            }, 5000);

        }
    };


    if (!open) return null;


    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">

            <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl">


                <div className="flex items-start justify-between border-b px-8 py-6">

                    <div className="flex gap-4">

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100">
                            <MapPin className="h-8 w-8 text-green-600" />
                        </div>


                        <div>

                            <h2 className="text-3xl font-bold text-gray-800">
                                Neue Adresse hinzufügen
                            </h2>


                            <p className="mt-1 text-gray-500">
                                Füllen Sie die Felder aus, um eine neue Adresse hinzuzufügen.
                            </p>

                        </div>

                    </div>


                    <button
                        onClick={onClose}
                        className="rounded-xl p-2 transition hover:bg-gray-100"
                    >
                        <X size={28} />
                    </button>

                </div>



                <div className="max-h-[70vh] overflow-y-auto px-8 py-8">


                    <h3 className="mb-4 text-lg font-semibold">
                        Adresstyp
                    </h3>



                    <div className="grid gap-4 md:grid-cols-2">


                        <label className={`cursor-pointer rounded-2xl border-2 p-5 transition ${newAddress.type === "Versand-Adresse"
                            ? "border-green-500"
                            : "border-gray-200"
                            }`}>

                            <input
                                type="radio"
                                name="type"
                                value="Versand-Adresse"
                                checked={newAddress.type === "Versand-Adresse"}
                                onChange={handleChange}
                                className="hidden"
                            />


                            <div className="flex items-center gap-4">

                                <Truck
                                    className={
                                        newAddress.type === "Versand-Adresse"
                                            ? "text-green-600"
                                            : "text-gray-600"
                                    }
                                    size={34}
                                />


                                <div>

                                    <h4 className="font-semibold text-lg">
                                        Lieferadresse
                                    </h4>


                                    <p className="text-sm text-gray-500">
                                        Wird für Lieferungen verwendet
                                    </p>

                                </div>

                            </div>

                        </label>





                        <label className={`cursor-pointer rounded-2xl border-2 p-5 transition ${newAddress.type === "Rechnungs-Adresse"
                            ? "border-green-500"
                            : "border-gray-200"
                            }`}>

                            <input
                                type="radio"
                                name="type"
                                value="Rechnungs-Adresse"
                                checked={newAddress.type === "Rechnungs-Adresse"}
                                onChange={handleChange}
                                className="hidden"
                            />


                            <div className="flex items-center gap-4">

                                <CreditCard
                                    className={
                                        newAddress.type === "Rechnungs-Adresse"
                                            ? "text-green-600"
                                            : "text-gray-600"
                                    }
                                    size={34}
                                />


                                <div>

                                    <h4 className="font-semibold text-lg">
                                        Rechnungsadresse
                                    </h4>


                                    <p className="text-sm text-gray-500">
                                        Wird für Rechnungen verwendet
                                    </p>

                                </div>

                            </div>

                        </label>


                    </div>





                    <div className="mt-8 grid gap-5 md:grid-cols-2">


                        <Input
                            icon={<User size={18} />}
                            label="Vorname *"
                            name="firstName"
                            value={newAddress.firstName}
                            onChange={handleChange}
                        />


                        <Input
                            icon={<User size={18} />}
                            label="Nachname *"
                            name="lastName"
                            value={newAddress.lastName}
                            onChange={handleChange}
                        />



                        <div className="md:col-span-2">

                            <Input
                                icon={<Home size={18} />}
                                label="Straße & Hausnummer *"
                                name="street"
                                value={newAddress.street}
                                onChange={handleChange}
                            />

                        </div>




                        <Input
                            icon={<MapPin size={18} />}
                            label="PLZ *"
                            name="plz"
                            value={newAddress.plz}
                            onChange={handleChange}
                        />



                        <Input
                            icon={<Building2 size={18} />}
                            label="Stadt *"
                            name="city"
                            value={newAddress.city}
                            onChange={handleChange}
                        />




                        <div className="md:col-span-2">

                            <Input
                                icon={<Globe size={18} />}
                                label="Land *"
                                name="country"
                                value={newAddress.country}
                                onChange={handleChange}
                            />

                        </div>





                        <div className="md:col-span-2">

                            <Input
                                icon={<Phone size={18} />}
                                label="Telefonnummer (optional)"
                                name="phone"
                                value={newAddress.phone}
                                onChange={handleChange}
                            />

                        </div>


                    </div>


                </div>





                <div className="flex flex-col-reverse gap-4 border-t bg-gray-50 px-8 py-6 sm:flex-row sm:justify-end">


                    <button
                        onClick={onClose}
                        className="rounded-xl border px-8 py-3 font-medium transition hover:bg-gray-100"
                    >
                        Abbrechen
                    </button>



                    <button
                        onClick={addNewAddress}
                        className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-8 py-3 font-semibold text-white transition hover:bg-green-700"
                    >

                        <Plus size={18} />

                        Adresse hinzufügen

                    </button>


                </div>


            </div>

        </div>

    );
}





function Input({ label, icon, name, value, onChange }) {

    return (

        <div>

            <label className="mb-2 block font-medium text-gray-700">
                {label}
            </label>



            <div className="flex items-center rounded-xl border bg-white px-4 py-3 focus-within:border-green-500">


                <div className="mr-3 text-gray-400">
                    {icon}
                </div>



                <input
                    name={name}
                    value={value}
                    onChange={onChange}
                    className="w-full bg-transparent outline-none"
                    placeholder={label.replace("*", "")}
                />


            </div>

        </div>

    );

}