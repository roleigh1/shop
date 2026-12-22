
export default function BreadcrumbsCheckout({ status }) {
    return (
        <div className="w-full flex justify-center">
            <div className="mt-4 flex w-full max-w-2xl items-center justify-center gap-2 sm:gap-3">

                {/* Lieferung */}
                <div className="flex min-w-0 flex-1 flex-col items-center gap-1 sm:flex-row sm:flex-none sm:gap-2">
                    <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold ${status === "Shipping"
                            ? "bg-red-500 text-white"
                            : status === "Review" || status === "Payment"
                                ? "bg-green-500 text-white"
                                : "bg-gray-200 text-black"
                            }`}
                    >
                        1
                    </span>
                    <h6 className="m-0 text-center text-xs sm:text-sm">
                        Lieferung
                    </h6>
                </div>

                <hr className="w-5 shrink-0 border-gray-300 sm:w-9" />

                {/* Bestellübersicht */}
                <div className={`flex min-w-0 flex-1 flex-col items-center gap-1 sm:flex-row sm:flex-none sm:gap-2 ${status === "Review" || status === "Payment"
                    ? "opacity-100"
                    : "opacity-50"
                    }`}>
                    <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold ${status === "Review"
                            ? "bg-red-500 text-white"
                            : status === "Payment"
                                ? "bg-green-500 text-white"
                                : "bg-gray-200 text-black"
                            }`}
                    >
                        2
                    </span>
                    <h6 className="m-0 text-center text-xs sm:text-sm">
                        Bestellübersicht
                    </h6>
                </div>

                <hr className="w-5 shrink-0 border-gray-300 sm:w-9" />

                {/* Zahlung */}
                <div className={`flex min-w-0 flex-1 flex-col items-center gap-1 sm:flex-row sm:flex-none sm:gap-2 ${status === "Payment" ? "opacity-100" : "opacity-50"
                    }`}>
                    <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-bold ${status === "Payment"
                            ? "bg-red-500 text-white"
                            : "bg-gray-200 text-black"
                            }`}
                    >
                        3
                    </span>
                    <h6 className="m-0 text-center text-xs sm:text-sm">
                        Zahlung
                    </h6>
                </div>

            </div>
        </div>
    );
}
