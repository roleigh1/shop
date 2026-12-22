import { useState, useEffect } from "react";
import { apiConfig } from "../config";
import Footer from "../Footer/Footer";
import CartTable from "./CartTable";
import Navbar from "../Nav/Navbar";
import BreadcrumbsCheckout from "./Breadcrumbs/Breadcrumbs";
import NewCustomer from "./NewCustomer";
import AlreadyCustomer from "./AlreadyCustomer";
import InfoBox from "./InfoBox";
import UserLogedInOrder from "./UserLogedInOrder";
import Guest from "./Guest";
import { useCart } from "../CartContext"


export default function CheckoutPage() {

  const { cart } = useCart();
  const [status, setStatus] = useState("");
  const [userLogedIn, setUserLogedIn] = useState(false);
  const [guest, setGuest] = useState(false);
  const [voucherApplied, setVoucherApplied] = useState({

  });
  const [voucherEmail, setVoucherEmail] = useState({
    state: false,
    adress: ""
  });
  const [loginToken] = useState(() => {
    const saved = localStorage.getItem("token");
    return saved;
  })
  const [token] = useState(() => {
    const saved = localStorage.getItem("voucherToken");
    return saved;
  })
  const [guestData, setGuestData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    plz: "",
    city: "",
    country: "",
    phone: "",
  })

  const [voucher, setVoucher] = useState({
    discountedGroup: "",
    voucherType: "",
    value: null,
    maxredemptions: null,
    currentredemptions: null,
    message: "",
  });
  const getVoucherValue = async () => {
    try {
      const req = await fetch(apiConfig.BASE_URL + apiConfig.endpoints.voucherCart, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token: token }),
      });
      const data = await req.json();

      if (data.message === "Voucher valid") {
        setVoucher({
          discountedGroup: data.response.DISCOUNTEDGROUP,
          voucherType: data.response.VOUCHERTYPE,
          value: data.response.VALUE,
          maxredemptions: data.response.MAXREDEMPTIONS,
          currentredemptions: data.CURRENTREDEMPTIONS,
          message: ""
        }
        )
      } else if (data.message === "Voucher data not found") {
        setVoucher({
          discountedGroup: "",
          voucherType: "",
          value: null,
          maxredemptions: null,
          currentredemptions: null,
          message: "Gutschein existiert nicht."
        }
        )
      }

    } catch (error) {
      console.error("Error getting voucher", error);
    }

  }
  useEffect(() => {

    if (loginToken) {
      setUserLogedIn(true);
      setStatus("Review")

    } else {
      setStatus("Shipping");
    }

  }, [loginToken, setStatus])
  useEffect(() => {

    if (token) {
      getVoucherValue();

    }

  }, [token])



  if (cart.length === 0) {
    window.location.href = "/";
  }



  return (
    <div className="container">

      <div>
        <Navbar />
      </div>

      <div className="mt-3">
        <h3 className="text-2xl font-semibold">Checkout</h3>
        <BreadcrumbsCheckout status={status} />
      </div>

      <div className="mt-2 flex w-full flex-col items-center gap-4 lg:flex-row lg:items-start lg:justify-center">

        {guest ? (
          <div className="w-full max-w-md">
            <Guest
              setGuest={setGuest}
              guestData={guestData}
              setGuestData={setGuestData}
              setUserLogedIn={setUserLogedIn}
            />
          </div>
        ) : (
          <>
            <div className={`w-full max-w-md p-1 ${userLogedIn ? "hidden" : ""}`}>
              <NewCustomer setUserLogedIn={setUserLogedIn} />
            </div>

            <div className="w-full max-w-md p-1">
              {userLogedIn ? (
                <UserLogedInOrder
                  setStatus={setStatus}
                  loginToken={localStorage.getItem("token")}
                  guestData={guestData}
                  token={token}
                  voucherApplied={voucherApplied}
                  setVoucherEmail={setVoucherEmail}
                />
              ) : (
                <AlreadyCustomer
                  setStatus={setStatus}
                  setUserLogedIn={setUserLogedIn}
                  setGuest={setGuest}
                  setVoucherEmail={setVoucherEmail}
                />
              )}
            </div>
          </>
        )}

        <div className="w-full max-w-md p-1">
          <CartTable
            voucher={voucher}
            token={token}
            voucherApplied={voucherApplied}
            setVoucherApplied={setVoucherApplied}
            voucherEmail={voucherEmail}
          />
          <InfoBox setStatus={setStatus} />
        </div>
      </div>
      <div className="mt-24">
        <Footer />
      </div>

    </div >
  );
}


