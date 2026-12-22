import {
    LayoutDashboard,
    Package,
    User,
    MapPin,
    Heart,
    LogOut
} from "lucide-react";
import { apiFetch } from "../../../Auth/authApi";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiConfig } from "../../../config";
export default function DashboardSidebar({ setNavState }) {
    const links = [
        { icon: LayoutDashboard, text: "Dashboard", path: "dashboard" },
        { icon: Package, text: "Bestellungen", path: "orders" },
        { icon: User, text: "Meine Daten", path: "personalData" },
        { icon: MapPin, text: "Adressen", path: "addresses" },
        { icon: Heart, text: "Merkliste", path: "wishlist" },
        { icon: LogOut, text: "Abmelden", path: "logout" }
    ];
    const navigate = useNavigate();
    const defaultProfilePicture = process.env.REACT_APP_DEFAULTPROFILE;
    const [image, setImage] = useState(null)
    const [personalData, setPersonalData] = useState();
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/Login");
        navigate(0)
    };
    useEffect(() => {
        const getProfileData = async () => {
            try {
                const response = await apiFetch(`${apiConfig.BASE_URL}${apiConfig.endpoints.profilePicture}`)
                setImage(response.profileImg);
                setPersonalData(response.user);

                console.log(response.profileImg)
            } catch (error) {
                console.error("error getting Profile Image", error)
            }
        }
        getProfileData();
    }, []);

    return (
        <aside className="w-72 border rounded-xl p-6 h-fit">

            <div className="flex items-center gap-4 border-b pb-6">

                <div className="w-14 h-14 rounded-full bg-gray-200" >
                    <img
                        src={image?.image || defaultProfilePicture}
                        alt="profil"
                        className=" h-full w-full  rounded-full object-cover"></img>
                </div>

                <div>
                    <h3 className="font-semibold">
                        Hallo <br/> {personalData?.firstName}
                    </h3>

                    <p className="text-sm text-gray-500">
                       {personalData?.email}
                    </p>
                </div>

            </div>

            <nav className="mt-6 flex flex-col gap-1">

                {links.map((link) => {
                    const Icon = link.icon;

                    return (
                        <button
                            key={link.text}
                            onClick={() => {
                                if (link.path === "logout") {
                                    handleLogout();
                                }
                                setNavState(link.path)
                            }}
                            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-50 hover:text-green-600 transition"
                        >
                            <Icon size={18} />
                            {link.text}
                        </button>
                    );
                })}

            </nav>

        </aside>
    );
}