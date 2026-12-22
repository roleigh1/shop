
import { apiFetch } from "../../../../Auth/authApi";
import { useState, useEffect } from "react";
import { apiConfig } from "../../../../config";
export default function MyOrders({
    setShowDetails,
    setDetailsId,
    dashOrderNav
}) {
    const [page, setPage] = useState(1);
    const [orders, setOrders] = useState([]);
    const [totalPages, setTotalPages] = useState(0);
    const [count, setCount] = useState(0);
    const [orderNav, setOrderNav] = useState("allOrders");
    const [sortOrders, setSortOrders] = useState("DESC");

    useEffect(() => {
        if (dashOrderNav === "Bestellungen") {
            setOrderNav("allOrders");
        }

        if (dashOrderNav === "In Bearbeitung") {
            setOrderNav("inWork");
        }

        if (dashOrderNav === "Versendet") {
            setOrderNav("finished");
        }

        setPage(1);
    }, [dashOrderNav]);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await apiFetch(
                    `${apiConfig.BASE_URL}${apiConfig.endpoints.orders}?page=${page}&nav=${orderNav}&sort=${sortOrders}`
                );

                setOrders(data.orders);
                setTotalPages(data.totalPages);
                setCount(data.count);

            } catch (error) {
                console.error("Error getting Orders for MyOrders");
            }
        };

        fetchOrders();
    }, [page, orderNav, sortOrders]);

    const tabs = [
        {
            name: "Alle Bestellungen",
            value: "allOrders"
        },
        {
            name: "In Bearbeitung",
            value: "inWork"
        },
        {
            name: "Versendet",
            value: "finished"
        },
    ];

    return (
        <div className="max-w-6xl mx-auto py-6 sm:py-10 px-4 sm:px-6 lg:px-0">

            {/* Header */}
            <div className="flex flex-col">

                <h1 className="text-2xl sm:text-3xl font-bold">
                    Meine Bestellungen
                </h1>

                <p className="text-gray-500 text-sm sm:text-base mt-2">
                    Hier finden Sie eine Übersicht aller Ihrer Bestellungen.
                </p>

            </div>


            {/* Tabs */}
            <div className="flex gap-6 sm:gap-8 mt-8 sm:mt-10 border-b overflow-x-auto whitespace-nowrap">

                {tabs.map((tab) => (
                    <button
                        key={tab.value}
                        onClick={() => {
                            setOrderNav(tab.value);
                            setPage(1);
                        }}
                        className={`pb-3 sm:pb-4 text-xs sm:text-sm transition shrink-0 ${
                            orderNav === tab.value
                                ? "border-b-2 border-green-500 text-green-600 font-semibold"
                                : "text-gray-500 hover:text-black"
                        }`}
                    >
                        {tab.name}
                    </button>
                ))}

            </div>


            {/* Count + Sortierung */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-6 sm:mt-8">

                <p className="text-gray-500 text-sm">
                    {count} Bestellungen gefunden
                </p>

                <div className="flex items-center justify-between sm:justify-end gap-3">

                    <span className="text-gray-500 text-xs sm:text-sm">
                        Sortieren nach
                    </span>

                    <select
                        value={sortOrders}
                        onChange={(e) => setSortOrders(e.target.value)}
                        className="border rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm bg-white"
                    >
                        <option value="DESC">
                            Neueste zuerst
                        </option>

                        <option value="ASC">
                            Älteste zuerst
                        </option>
                    </select>

                </div>

            </div>


            {/* Bestellungen */}
            <div className="space-y-4 sm:space-y-5 mt-5 sm:mt-6">

                {orders.map((order) => (

                    <div
                        key={order.id}
                        className="
                            border rounded-xl
                            p-4 sm:p-5
                            shadow-sm
                        "
                    >

                        {/* MOBILE */}
                        <div className="lg:hidden">

                            {/* Obere Zeile */}
                            <div className="flex items-start gap-3">

                                <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-gray-50">

                                    <img
                                        src={order.firstProductImage}
                                        alt=""
                                        className="h-full w-full object-contain"
                                    />

                                </div>

                                <div className="flex-1 min-w-0">

                                    <div className="flex justify-between items-start gap-2">

                                        <h3 className="font-semibold text-sm">
                                            Bestellung #{order.id}
                                        </h3>

                                        <span
                                            className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-medium ${
                                                order.shipped
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-yellow-100 text-yellow-700"
                                            }`}
                                        >
                                            {order.shipped
                                                ? "Versendet"
                                                : "In Bearbeitung"}
                                        </span>

                                    </div>

                                    <p className="text-gray-500 text-xs mt-1">
                                        {new Date(
                                            order.createdAt
                                        ).toLocaleDateString("de-DE")}
                                    </p>

                                    <p className="text-gray-500 text-xs mt-1">
                                        {order.item.split(",").length} Artikel
                                    </p>

                                </div>

                            </div>


                            {/* Untere Informationen */}
                            <div className="border-t mt-4 pt-4 flex justify-between items-center">

                                <div>

                                    <p className="text-gray-500 text-xs">
                                        Gesamtbetrag
                                    </p>

                                    <p className="font-bold text-sm mt-1">
                                        {order.total
                                            .toFixed(2)
                                            .replace(".", ",")} €
                                    </p>

                                </div>


                                <button
                                    className="
                                        border border-green-500
                                        text-green-600
                                        rounded-lg
                                        px-3 py-2
                                        text-xs
                                        hover:bg-green-50
                                        transition
                                    "
                                    onClick={() => {
                                        setDetailsId(order.id);
                                        setShowDetails(true);
                                    }}
                                >
                                    Details →
                                </button>

                            </div>

                        </div>


                        {/* DESKTOP */}
                        <div className="hidden lg:grid grid-cols-[2fr_1fr_1fr_auto] gap-6 items-center">

                            {/* Bestellung */}
                            <div className="flex items-center gap-4 min-w-0">

                                <div className="h-[68px] w-[80px] flex-shrink-0 overflow-hidden rounded-lg bg-gray-50">

                                    <img
                                        src={order.firstProductImage}
                                        alt=""
                                        className="h-full w-full object-contain"
                                    />

                                </div>

                                <div className="flex flex-col gap-1 min-w-0">

                                    <h3 className="font-semibold text-sm">
                                        Bestellung #{order.id}
                                    </h3>

                                    <p className="text-gray-500 text-xs">
                                        Bestelldatum:{" "}
                                        {new Date(
                                            order.createdAt
                                        ).toLocaleDateString("de-DE")}
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        {order.item.split(",").length} Artikel
                                    </p>

                                </div>

                            </div>


                            {/* Status */}
                            <div className="flex flex-col justify-center">

                                <p className="text-gray-500 text-sm mb-2">
                                    Status
                                </p>

                                <span
                                    className={`inline-flex w-fit px-3 py-1 rounded-full text-xs font-medium ${
                                        order.shipped
                                            ? "bg-green-100 text-green-700"
                                            : "bg-yellow-100 text-yellow-700"
                                    }`}
                                >
                                    {order.shipped
                                        ? "Versendet"
                                        : "In Bearbeitung"}
                                </span>

                                <p className="text-xs text-gray-400 mt-2">
                                    {order.shipped
                                        ? `Versendet am ${new Date(
                                              order.updatedAt
                                          ).toLocaleDateString("de-DE")}`
                                        : "Wird vorbereitet"}
                                </p>

                            </div>


                            {/* Gesamt */}
                            <div className="flex flex-col justify-center">

                                <p className="text-gray-500 text-sm">
                                    Gesamtbetrag
                                </p>

                                <h3 className="font-bold text-sm mt-2">
                                    {order.total
                                        .toFixed(2)
                                        .replace(".", ",")} €
                                </h3>

                            </div>


                            {/* Details */}
                            <div className="flex justify-end">

                                <button
                                    className="
                                        h-10 px-4
                                        whitespace-nowrap
                                        border border-green-500
                                        text-green-600
                                        rounded-lg
                                        hover:bg-green-50
                                        transition
                                        text-xs
                                    "
                                    onClick={() => {
                                        setDetailsId(order.id);
                                        setShowDetails(true);
                                    }}
                                >
                                    Details ansehen →
                                </button>

                            </div>

                        </div>

                    </div>

                ))}

            </div>


            {/* Pagination */}
            <div className="flex justify-center items-center gap-2 mt-8 sm:mt-10">

                <button
                    className="
                        w-9 h-9 sm:w-10 sm:h-10
                        border rounded-lg
                        text-sm
                        disabled:opacity-40
                    "
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                >
                    {"<"}
                </button>

                <button
                    className="
                        w-9 h-9 sm:w-10 sm:h-10
                        rounded-lg
                        bg-green-600
                        text-white
                        text-sm
                    "
                >
                    {page}
                </button>

                <button
                    className="
                        w-9 h-9 sm:w-10 sm:h-10
                        border rounded-lg
                        text-sm
                        disabled:opacity-40
                    "
                    disabled={page === totalPages}
                    onClick={() => setPage(page + 1)}
                >
                    {">"}
                </button>

            </div>

        </div>
    );
}

