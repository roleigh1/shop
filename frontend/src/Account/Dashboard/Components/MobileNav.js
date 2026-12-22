import {
    LayoutDashboard,
    Package,
    User,
    MapPin,
    Heart,
    LogOut
} from "lucide-react";

export default function MobileNav({setNavState}) {



    const links = [
        { icon: LayoutDashboard, text: "Dashboard", path: "dashboard" },
        { icon: Package, text: "Bestellungen", path: "orders" },
        { icon: User, text: "Daten", path: "personalData" },
        { icon: MapPin, text: "Adressen", path: "addresses" },
        { icon: Heart, text: "Merkliste", path: "wishlist" },
        { icon: LogOut, text: "Abmelden", path: "logout" }
    ];

    return (

        <div>
            <div className="w-full h-[5rem] flex flex-row rounded-t-lg  border-t shadow-[0_-2px_8px_rgba(0,0,0,0.08)] fixed  bottom-0 left-0  bg-white">
                {
                    links.map((link) => {
                        const Icon = link.icon
                        return (
                            <button
                                key={link.text}
                                onClick={() => setNavState(link.path)}
                                className="flex items-center w-full h-[4.5rem] flex-col justify-center text-[10px] rounded-lg hover:bg-green-50 hover:text-green-600 transition "
                            >
                                <Icon size={15} />
                                {link.text}
                            </button>
                        )
                    })
                }

            </div>

        </div>
    )

}