import { Pencil, Trash2, Plus, Info, Save, X } from "lucide-react";
import { apiFetch } from "../../../../../Auth/authApi";
import { useState, useEffect } from "react";
import AddAddressModal from "./AddAddressModal";
import { apiConfig } from "../../../../../config";

export default function MyAdress() {

    const [addresses, setAddresses] = useState([]);
    const [editIndex, setEditIndex] = useState(null);
    const [editData, setEditData] = useState({});
    const [message, setMessage] = useState({
        type: "",
        text: ""
    });
    const [open, setOpen] = useState(false);
    const getAddresses = async () => {
        try {

            const data = await apiFetch(
                `${apiConfig.BASE_URL}${apiConfig.endpoints.getAddresses}`
            );

            setAddresses(data.addresses);
        } catch (error) {
            console.error("Error getting addresses", error);
        }
    };

    useEffect(() => {
        getAddresses();
    }, []);
    const deleteAddress = async (address) => {
        try {
            const destroyAddress = await apiFetch(`${apiConfig.BASE_URL}${apiConfig.endpoints.deleteAdress}?type=${address.type}`, {
                method: "DELETE"
            })
            if (destroyAddress) {
                await getAddresses();
                setMessage({
                    text: destroyAddress.message,
                    type: "success"
                })
                setTimeout(() => {
                    setMessage({
                        text: "",
                        type: ""
                    });
                }, 5000);

            }
        } catch (error) {
            console.error("Error deleting Address");
            setMessage({
                text: "Ein fehler ist beim löschen der Adresse aufgetreten",
                type: "success"
            })
            setTimeout(() => {
                setMessage({
                    text: "",
                    type: ""
                });
            }, 5000);
        }

    }




    const startEdit = (address, index) => {

        setEditIndex(index);

        setEditData({
            firstName: address.firstName,
            lastName: address.lastName,
            street: address.street,
            city: address.city,
            country: address.country,
            phone: address.phone,
            type: address.type
        });

    }



    const handleChange = (e) => {

        setEditData({
            ...editData,
            [e.target.name]: e.target.value
        });

    }
    const onClose = () => {

        setOpen(false);
    }


    const saveAddress = async (id) => {

        try {

            const response = await apiFetch(
                `${apiConfig.BASE_URL}${apiConfig.endpoints.adressUpdate}`,
                {
                    method: "PUT",
                    body: JSON.stringify({ newAddresses: editData })
                }
            );


            setAddresses(prev =>
                prev.map(address =>
                    address.id === id
                        ? { ...address, ...editData }
                        : address
                )
            );
            setMessage({
                text: response.message || "Adresse erfolgreich aktualisiert",
                type: "success"
            })
            setEditIndex(null);
            setTimeout(() => {
                setMessage({
                    text: "",
                    type: ""
                });
            }, 5000);
            await getAddresses()
        } catch (error) {
            setMessage({
                text: "Etwas ist schiefgelaufen.",
                type: "error"
            })
            setTimeout(() => {
                setMessage({
                    text: "",
                    type: ""
                });
            }, 5000);
            console.error("Update address error", error);

        }

    }



    const cancelEdit = () => {
        setEditIndex(null);
        setEditData({});
    }



    return (

        <section className="rounded-2xl border border-zinc-200 bg-white p-8">


            <div className="flex items-center justify-between">

                <div>

                    <h2 className="text-3xl font-bold text-zinc-800">
                        Meine Adressen
                    </h2>

                    <p className="text-zinc-500 mt-1">
                        Verwalten Sie Ihre Liefer- und Rechnungsadressen.
                    </p>

                </div>


                <button
                    className="
                    flex items-center gap-2 
                    rounded-xl bg-[#6BA539] 
                    px-5 py-3 text-white 
                    font-medium hover:bg-[#5d9332]
                    transition"
                    onClick={() => setOpen(true)}

                >

                    <Plus size={18} />
                    Neue Adresse

                </button>


            </div>
            {
                open ? (
                    <AddAddressModal
                        open={open}
                        onClose={onClose}
                        setMessage={setMessage}
                        getAddresses={getAddresses}
                    />
                ) : null
            }
            {message.text && (
                <div
                    className={`mt-5 rounded-xl p-3 text-sm ${message.type === "success"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                        }`}
                >
                    {message.text}
                </div>
            )}

            <div className="space-y-5 mt-8">


                {addresses.map((address, index) => (


                    <div
                        key={index}
                        className="
                        rounded-2xl 
                        border border-zinc-200 
                        p-6 hover:shadow-sm transition"
                    >


                        <div className="flex justify-between items-start">


                            <span
                                className="
                                rounded-full bg-zinc-100 
                                px-3 py-1 text-xs text-zinc-600"
                            >
                                {address.type}
                            </span>





                        </div>



                        {
                            editIndex === index ? (


                                <div className="mt-5 space-y-3">


                                    <div className="grid grid-cols-2 gap-3">


                                        <input
                                            name="firstName"
                                            value={editData.firstName || ""}
                                            onChange={handleChange}
                                            disabled
                                            className="border rounded-lg p-2"
                                            placeholder="Vorname"
                                        />


                                        <input
                                            name="lastName"
                                            disabled
                                            value={editData.lastName || ""}
                                            onChange={handleChange}
                                            className="border rounded-lg p-2"
                                            placeholder="Nachname"
                                        />


                                    </div>



                                    <input
                                        name="street"
                                        value={editData.street || ""}
                                        onChange={handleChange}
                                        className="border rounded-lg p-2 w-full"
                                        placeholder="Straße"
                                    />



                                    <input
                                        name="city"
                                        value={editData.city || ""}
                                        onChange={handleChange}
                                        className="border rounded-lg p-2 w-full"
                                        placeholder="Stadt"
                                    />



                                    <input
                                        name="country"
                                        value={editData.country || ""}
                                        onChange={handleChange}
                                        className="border rounded-lg p-2 w-full"
                                        placeholder="Land"
                                    />



                                    <input
                                        name="phone"
                                        value={editData.phone || ""}
                                        onChange={handleChange}
                                        className="border rounded-lg p-2 w-full"
                                        placeholder="Telefon"
                                    />


                                </div>


                            ) : (



                                <div className="mt-5">


                                    <h3 className="text-lg font-semibold">

                                        {address.firstName} {address.lastName}

                                    </h3>


                                    <div className="mt-3 text-zinc-600 leading-7">

                                        <p>{address.street}</p>
                                        <p>{address.city}</p>
                                        <p>{address.country}</p>
                                        <p>{address.phone}</p>

                                    </div>


                                </div>


                            )

                        }





                        <div className="flex justify-end gap-6 mt-6">


                            {
                                editIndex === index ? (

                                    <>


                                        <button
                                            onClick={() => saveAddress(index)}
                                            className="
                                    flex items-center gap-2
                                    text-[#6BA539]
                                    hover:underline"
                                        >

                                            <Save size={16} />
                                            Speichern

                                        </button>



                                        <button
                                            onClick={cancelEdit}
                                            className="
                                    flex items-center gap-2
                                    text-zinc-500
                                    hover:underline"
                                        >

                                            <X size={16} />
                                            Abbrechen

                                        </button>


                                    </>


                                ) : (


                                    <button
                                        onClick={() => startEdit(address, index)}
                                        className="
                                    flex items-center gap-2
                                    text-[#6BA539]
                                    hover:underline"
                                    >

                                        <Pencil size={16} />
                                        Bearbeiten

                                    </button>


                                )
                            }



                            {address.type !== "Standard-Adresse" && (
                                <button
                                    className="flex items-center gap-2 text-red-500 hover:underline"
                                    onClick={() => deleteAddress(address)}
                                >
                                    <Trash2 size={16} />
                                    Löschen
                                </button>
                            )}


                        </div>



                    </div>


                ))}


            </div>
            <div
                className="
                mt-8 rounded-xl 
                bg-green-50 border border-green-100 
                p-5 flex gap-3"
            >

                <Info
                    className="text-[#6BA539] mt-0.5"
                    size={20}
                />


                <div>

                    <p className="font-semibold text-zinc-700">
                        Hinweis
                    </p>

                    <p className="text-sm text-zinc-500 mt-1">
                        Ihre Standard-Lieferadresse wird automatisch beim
                        Checkout vorausgewählt.
                    </p>

                </div>


            </div>


        </section>

    );
}