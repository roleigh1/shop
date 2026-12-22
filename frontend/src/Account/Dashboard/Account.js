import Navbar from "../../Nav/Navbar";
import Footer from "../../Footer/Footer";
import DashboardSidebar from "./Components/Nav";
import { apiFetch } from "../../Auth/authApi";
import { useState, useEffect } from "react";
import Dashboard from "./Components/Dashboard";
import Orders from "./Components/Orders";
import MyData from "./Components/MyData";
import MyAdress from "./Components/MyData/MyAdresses/MyAdresses";
import MyWishlist from "./Components/Wishlist/MyWishlist";
import { useNavigate } from "react-router-dom";
import MobileNav from "./Components/MobileNav";
import { apiConfig } from "../../config";
export default function AccountInterface() {
    const [counterData, setCounterData] = useState({
        allOrdersCounter: 0,
        shippedOrdersCounter: 0,
        newOrdersCounter: 0,

    })
    const navigate = useNavigate();
    const [lastThreeOrders, setLastThreeOrders] = useState([]);
    const [navState, setNavState] = useState("dashboard");
    const [orders, setOrders] = useState([]);
    const [dashOrderNav, setDashOrderNav] = useState("");


    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                const data = await apiFetch(`${apiConfig.BASE_URL}${apiConfig.endpoints.dashboard}`);

                setCounterData({
                    allOrdersCounter: data.allOrdersCounter,
                    shippedOrdersCounter: data.shippedOrdersCounter,
                    newOrdersCounter: data.newOrdersCounter,
                })
                setLastThreeOrders(
                    data.lastThreeOrders
                )
                setOrders(
                    data.orders
                )

            } catch (err) {
                console.error("error", err)
            }
        }
        loadDashboardData();
    }, [])


    return (
        <div className="container">
            <div className="container mx-auto">
                <Navbar />

                <div className="py-14 flex gap-8 ">
                    <aside className="hidden lg:block ">
                        <DashboardSidebar setNavState={setNavState} />
                    </aside>


                    <div>
                        {navState === "dashboard" && <Dashboard counterData={counterData} lastThreeOrders={lastThreeOrders} setNavState={setNavState} setDashOrderNav={setDashOrderNav} />}
                        {navState === "orders" && <Orders orders={orders} dashOrderNav={dashOrderNav} />}
                        {navState === "personalData" && <MyData />}
                        {navState === "addresses" && <MyAdress />}
                        {navState === "wishlist" && <MyWishlist />}

                    </div>
                    <nav className="lg:hidden">
                        <MobileNav setNavState={setNavState} />

                    </nav>
                </div>
            </div>

            <Footer />
        </div>
    );
}