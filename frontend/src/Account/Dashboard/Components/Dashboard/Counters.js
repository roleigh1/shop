import {
    Package,
    Clock3,
    Truck,
} from "lucide-react";

export default function DashboardHeader({ counterData, setNavState, setDashOrderNav }) {
    const cards = [
        {
            title: "Bestellungen",
            value: counterData.allOrdersCounter,
            icon: Package,
            color: "text-green-600"
        },
        {
            title: "In Bearbeitung",
            value: counterData.newOrdersCounter,
            icon: Clock3,
            color: "text-orange-500"
        },
        {
            title: "Versendet",
            value: counterData.shippedOrdersCounter,
            icon: Truck,
            color: "text-green-500"
        },

    ];

    return (
        <div className="flex flex-col gap-3">

            <div className="flex flex-col mt-[-4rem] lg:mt-3">
                <h1 className="text-3xl font-bold ">
                    Mein Dashboard
                </h1>

                <p className="text-gray-500 ">
                    Übersicht Ihrer Bestellungen und Kontoinformationen.
                </p>
            </div>

            <div className="flex lg:flex-row flex-col gap-2">
                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="rounded-xl border p-3 flex justify-between items-center shadow-sm hover:shadow-md transition w-[80%] lg:h-full h-[6rem]"
                        >
                            <div className="flex justify-between items-center">

                                <div>
                                    <div className="flex flex-row gap-4 justify-center">
                                        <p className="text-gray-500 text-xs w-full ">
                                            {card.title}
                                        </p>

                                        <Icon
                                            className={`${card.color} relative bottom-2`}

                                            size={30}
                                        />
                                    </div>


                                    <h2 className="text-2xl font-bold relative top-3">
                                        {card.value}
                                    </h2>
                                </div>


                            </div>

                            <button className=" text-green-600 text-xs font-medium hover:underline relative top-7" onClick={() => {



                                setNavState("orders")
                                setDashOrderNav(card.title)
                            }}>
                                Anzeigen →
                            </button>

                        </div>
                    );
                })}
            </div>

        </div>
    )
}