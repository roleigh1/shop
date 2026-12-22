
import { User, MapPin } from "lucide-react";

export default function AccountCards({ setNavState }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

            {/* Persönliche Daten */}
            <div className="border rounded-xl p-4 sm:p-6 flex justify-between items-center gap-4">

                <div className="min-w-0">

                    <h3 className="text-base sm:text-xl font-semibold">
                        Persönliche Daten
                    </h3>

                    <p className="text-gray-500 text-sm sm:text-base mt-2">
                        Verwalten Sie Ihre persönlichen Informationen.
                    </p>

                    <button
                        onClick={() => setNavState("personalData")}
                        className="mt-4 sm:mt-5 border px-3 sm:px-5 py-2 rounded-lg text-sm sm:text-base hover:bg-gray-100"
                    >
                        Daten bearbeiten
                    </button>

                </div>

                <div className="shrink-0 w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-green-100 flex items-center justify-center">
                    <User
                        className="text-green-600"
                        size={24}
                        strokeWidth={2}
                    />
                </div>

            </div>


            {/* Adressen */}
            <div className="border rounded-xl p-4 sm:p-6 flex justify-between items-center gap-4">

                <div className="min-w-0">

                    <h3 className="text-base sm:text-xl font-semibold">
                        Adressen verwalten
                    </h3>

                    <p className="text-gray-500 text-sm sm:text-base mt-2">
                        Liefer- und Rechnungsadressen verwalten.
                    </p>

                    <button
                        onClick={() => setNavState("addresses")}
                        className="mt-4 sm:mt-5 border px-3 sm:px-5 py-2 rounded-lg text-sm sm:text-base hover:bg-gray-100"
                    >
                        Adressen
                    </button>

                </div>

                <div className="shrink-0 w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-green-100 flex items-center justify-center">
                    <MapPin
                        className="text-green-600"
                        size={24}
                        strokeWidth={2}
                    />
                </div>

            </div>

        </div>
    );
}

