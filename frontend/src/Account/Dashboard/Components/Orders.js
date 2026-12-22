import { useState } from "react"
import MyOrders from "./Orders/MyOrders"
import OrderDetails from "./Orders/OrderDetails"

export default function Orders({ dashOrderNav}) {
    const [showDetails, setShowDetails] = useState(false);
    const [detailsId, setDetailsId] = useState(null);



    return (
        <div>
            {
                !showDetails ? (
                    <MyOrders
                        setShowDetails={setShowDetails}
                        setDetailsId={setDetailsId}
                         dashOrderNav={dashOrderNav}
                    />
                ) : (
                    <OrderDetails
                        detailsId={detailsId}
                        setShowDetails={setShowDetails}
                    />
                )
            }


        </div>
    )
}