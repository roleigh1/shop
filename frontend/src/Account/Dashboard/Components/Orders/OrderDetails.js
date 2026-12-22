import {
    CheckCircle,
    ChevronLeft,

    Phone,
} from "lucide-react";
import { useEffect, useState } from "react";
import { apiFetch } from "../../../../Auth/authApi";
import { apiConfig } from "../../../../config";
export default function OrderDetails({ setShowDetails, detailsId }) {
    const [orderDetails, setOrderDetails] = useState([]);


    useEffect(() => {
        const getOrderDetails = async () => {
            try {
                const data = await apiFetch(`${apiConfig.BASE_URL}${apiConfig.endpoints.detailsOrder}?detailsId=${detailsId}`);
                setOrderDetails(data.orderDetails);
                console.log("Shipped:", data.orderDetails?.shipped);
            } catch (error) {
                console.error(error);
            }
        }
        getOrderDetails();
    }, [detailsId])

    const items = orderDetails?.item?.split(",").map(item => {
        const [name, quantity, price] = item.trim().split(":");

        return {
            name,
            quantity: Number(quantity),
            price: Number(price),
        };
    });
    const city = orderDetails?.city;
    const capitalizedCity = city?.charAt(0).toUpperCase() + city?.slice(1);
    console.log(items);

    return (

        <div className="max-w-6xl mx-auto py-10">


            <div className="flex items-center gap-2 text-sm text-gray-500 mb-5">
                <span className="text-green-600">Bestellungen</span>
                <span>›</span>
                <span>Bestellung #{orderDetails?.id}</span>
            </div>

            <div className="flex justify-between items-start ">

                <div>
                    <h1 className="text-3xl font-bold">
                        Bestellung #{orderDetails?.id}
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Bestelldatum:{" "}
                        {new Date(orderDetails?.createdAt).toLocaleString("de-DE")}
                    </p>
                </div>

                <button onClick={() => setShowDetails(false)} className="border rounded-lg px-5 py-3 flex items-center gap-2 hover:bg-gray-100">
                    <ChevronLeft size={18} />
                    Zurück zu Bestellungen
                </button>

            </div>


            <div className="border rounded-xl grid grid-cols-3 divide-x mb-2">


                <div className="p-6">

                    <p className="text-gray-500 mb-4">
                        Status
                    </p>

                    <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        <CheckCircle size={15} />
                        {orderDetails?.shipped ? "Versendet" : "In Bearbeitung"}
                    </span>

                    <p className="mt-5 text-sm text-gray-500">
                        Versendet am{" "}
                        {new Date(orderDetails?.updatedAt).toLocaleDateString("de-DE")}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                        Sendungsnummer: GLS123456789DE
                    </p>

                </div>


                <div className="p-6">

                    <p className="font-semibold mb-4">
                        Lieferadresse
                    </p>

                    <p>{orderDetails?.firstName} {orderDetails?.lastName}</p>
                    <p>{orderDetails?.street}</p>
                    <p>{orderDetails?.plz} {capitalizedCity} {orderDetails?.country}</p>

                </div>



            </div>


            <div className="border rounded-xl mb-8">

                <div className="p-6 border-b">
                    <h2 className="font-semibold text-lg">
                        Bestellübersicht
                    </h2>
                </div>


                <table className="w-full">
                    <thead className="text-left border-b">
                        <tr>
                            <th className="p-5">Artikel</th>
                            <th>Preis</th>
                            <th>Menge</th>
                            <th>Gesamt</th>
                        </tr>
                    </thead>

                    <tbody>
                        {items?.map((item, index) => (
                            <tr key={index} className="border-b">
                                <td className="p-5">
                                    <h3 className="font-semibold text-xl">
                                        {item.name}
                                    </h3>
                                </td>

                                <td>
                                    {(item.price / item.quantity / 100).toFixed(2)} €
                                </td>

                                <td>
                                    {item.quantity}
                                </td>

                                <td>
                                    {((item.price / item.quantity) / 100 * item.quantity).toFixed(2)} €
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>


                <div className="p-6 flex justify-end">

                    <div className="w-72 space-y-2">

                        <div className="flex justify-between">
                            <span>Zwischensumme</span>
                            <span>{orderDetails?.total?.toFixed(2)} €</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Versandkosten</span>
                            <span>0,00 €</span>
                        </div>

                        <div className="flex justify-between font-bold text-green-600 text-lg">
                            <span>Gesamtbetrag</span>
                            <span>{orderDetails?.total?.toFixed(2)} €</span>
                        </div>

                    </div>

                </div>

            </div>


            <div className="grid grid-cols-2 gap-6 mt-[-2rem]" >

                <div className="border rounded-xl p-6">

                    <h2 className="font-semibold mb-5">
                        Bestellverlauf
                    </h2>

                    <div className="space-y-5">

                        <div className="flex gap-3">
                            <CheckCircle
                                className="text-green-600"
                                size={18}
                            />

                            <div>
                                <p className="font-medium">
                                    Bestellung aufgegeben
                                </p>

                                <p className="text-sm text-gray-500">
                                    {new Date(orderDetails?.createdAt).toLocaleString("de-DE")}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <CheckCircle
                                className="text-green-600"
                                size={18}
                            />

                            <div>
                                <p className="font-medium">
                                    Zahlung bestätigt
                                </p>

                                <p className="text-sm text-gray-500">
                                    {new Date(orderDetails?.createdAt).toLocaleString("de-DE")}
                                </p>
                            </div>
                        </div>

                        {orderDetails?.shipped ? (
                            <div className="flex gap-3">
                                <CheckCircle className="text-green-600" size={18} />

                                <div>
                                    <p className="font-medium">
                                        Bestellung versendet
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {new Date(orderDetails?.updatedAt).toLocaleString("de-DE")}
                                    </p>
                                </div>
                            </div>

                        ) : null}
                    </div>
                </div>
                <div className="border rounded-xl p-6">

                    <h2 className="font-semibold">
                        Hilfe & Support
                    </h2>

                    <p className="text-gray-500 mt-2 mb-6">
                        Bei Fragen zu Ihrer Bestellung helfen wir Ihnen gerne weiter.
                    </p>

                    <button className="border border-green-500 text-green-600 rounded-lg px-5 py-3 flex items-center gap-2 hover:bg-green-50">
                        <Phone size={18} />
                        Kontakt aufnehmen
                    </button>

                </div>

            </div>

        </div>
  
    );
}