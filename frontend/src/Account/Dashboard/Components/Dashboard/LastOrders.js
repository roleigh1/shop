
export default function OrdersTable({
    lastThreeOrders,
    setDetailsId,
    setShowDetails
}) {
    return (
        <div className="border rounded-xl p-4 sm:p-6 w-full">

            <div className="flex justify-between mb-4 sm:mb-6">
                <h2 className="text-base sm:text-xl lg:text-2xl font-semibold">
                    Letzte Bestellungen
                </h2>
            </div>

            {/* Desktop / Tablet */}
            <div className="hidden sm:block overflow-x-auto">
                <table className="w-full">
                    <thead className="border-b">
                        <tr className="text-left text-sm lg:text-lg">
                            <th className="pb-3">Bestellung</th>
                            <th className="pb-3">Datum</th>
                            <th className="pb-3">Status</th>
                            <th className="pb-3">Gesamt</th>
                            <th className="pb-3"></th>
                        </tr>
                    </thead>

                    <tbody>
                        {lastThreeOrders.map((order) => {
                            const status =
                                order.shipped === 1
                                    ? "Versendet"
                                    : "In Bearbeitung";

                            const date = new Date(
                                order.createdAt
                            ).toLocaleDateString("de-DE");

                            return (
                                <tr
                                    key={order.id}
                                    className="border-b last:border-b-0"
                                >
                                    <td className="py-4">{order.id}</td>

                                    <td>{date}</td>

                                    <td>
                                        <span
                                            className={
                                                order.shipped === 1
                                                    ? "text-green-600 text-sm lg:text-base"
                                                    : "text-orange-500 text-sm lg:text-base"
                                            }
                                        >
                                            {status}
                                        </span>
                                    </td>

                                    <td>{order.total} €</td>

                                    <td className="text-right">
                                        <button
                                            className="border rounded-lg px-4 py-2 text-sm hover:bg-gray-100"
                                            onClick={() => {
                                                setDetailsId(order.id);
                                                setShowDetails(true);
                                            }}
                                        >
                                            Details
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>


            {/* Mobile */}
            <div className="sm:hidden space-y-3">
                {lastThreeOrders.map((order) => {
                    const status =
                        order.shipped === 1
                            ? "Versendet"
                            : "In Bearbeitung";

                    const date = new Date(
                        order.createdAt
                    ).toLocaleDateString("de-DE");

                    return (
                        <div
                            key={order.id}
                            className="border rounded-lg p-4"
                        >
                            <div className="flex justify-between items-start gap-3">

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Bestellung
                                    </p>

                                    <p className="font-semibold text-sm">
                                        #{order.id}
                                    </p>
                                </div>

                                <span
                                    className={
                                        order.shipped === 1
                                            ? "text-green-600 text-xs font-medium"
                                            : "text-orange-500 text-xs font-medium"
                                    }
                                >
                                    {status}
                                </span>
                            </div>

                            <div className="flex justify-between items-center mt-4">

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Datum
                                    </p>

                                    <p className="text-sm">
                                        {date}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="text-xs text-gray-500">
                                        Gesamt
                                    </p>

                                    <p className="font-semibold text-sm">
                                        {order.total} €
                                    </p>
                                </div>

                                <button
                                    className="border rounded-lg px-3 py-2 text-xs hover:bg-gray-100"
                                    onClick={() => {
                                        setDetailsId(order.id);
                                        setShowDetails(true);
                                    }}
                                >
                                    Details
                                </button>

                            </div>
                        </div>
                    );
                })}
            </div>

        </div>
    );
}
