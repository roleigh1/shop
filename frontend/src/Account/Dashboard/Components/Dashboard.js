import DashboardHeader from "./Dashboard/Counters"
import OrdersTable from "./Dashboard/LastOrders"
import AccountCards from "./Dashboard/DataAndAdress"
import { useState } from "react"
import OrderDetails from "./Orders/OrderDetails"

export default function Dashboard({ counterData, lastThreeOrders, setNavState, setDashOrderNav }) {
    const [showDetails, setShowDetails] = useState(false);
    const [detailsId, setDetailsId] = useState(false);


    return (
        <div className="flex-1 flex flex-col gap-8">
            <DashboardHeader counterData={counterData} setNavState={setNavState} setDashOrderNav={setDashOrderNav} />
            {
                showDetails ? (
                    <OrderDetails detailsId={detailsId} setShowDetails={setShowDetails} />
                ) : (

                    <OrdersTable lastThreeOrders={lastThreeOrders} setShowDetails={setShowDetails} setDetailsId={setDetailsId} />

                )
            }

            <AccountCards setNavState={setNavState} />

        </div>
    )
}