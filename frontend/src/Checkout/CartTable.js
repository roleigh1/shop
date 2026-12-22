import { useState, useEffect } from "react";
import { useCart } from "../CartContext";
import Decimal from "decimal.js";
import "react-datepicker/dist/react-datepicker.css";
import { apiConfig } from "../config";
import { CircleCheck, CircleAlert, BadgePercent } from 'lucide-react';

export default function CartTable({ voucher, token, voucherApplied, setVoucherApplied, voucherEmail }) {
  const Message = ({ message }) => (
    <section>
      <p>{message}</p>
    </section>
  );
  const [showVoucherMessage, setShowVoucherMessage] = useState(false);
  const [message, setMessage] = useState("");
  const [hasValidVoucher, setHasValidVoucher] = useState();
  const [voucherApplyNotReady, setVoucherApplyNotReady] = useState(false);


  const { cart, updateQuantity, removeFromCart, totalValue } = useCart();
  useEffect(() => {
    if (token) {
      setHasValidVoucher(true);
    } else {
      setHasValidVoucher(false);
    }
  }, [token])
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const successMessage =
      "Order placed! You will receive an email confirmation.";
    const canceledMessage =
      "Order canceled -- continue to shop around and checkout when you're ready.";

    const status = query.get("success")
      ? "success"
      : query.get("canceled")
        ? "canceled"
        : null;

    if (status) {
      setMessage(status === "success" ? successMessage : canceledMessage);
    }
  }, []);




  const handleVoucherApply = async () => {
    try {
      if (!voucherEmail.state) {
        setVoucherApplyNotReady(true);
        return;
      }
      if (!token) {
        setShowVoucherMessage(true);


        setVoucherApplied({
          state: false,
          message: "Du benötigen einen Gutschein-Link,\n um einen Gutschein auf dein Warenkorb anzuwenden.",
        });

        setTimeout(() => {
          setShowVoucherMessage(false)
        }, 5000)
        return;

      }
      const response = await fetch(apiConfig.BASE_URL + apiConfig.endpoints.voucherApply, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: token,
          cart: cart,
          email: voucherEmail.adress

        })
      }
      );
      const data = await response.json();
      if (!response.ok) {
        console.error("ERROR:", data.message);

      }
      setShowVoucherMessage(true)
      let messageText = "";
      let stateValid = false;
      let state = true;
      switch (data.message) {
        case "Voucher applied successfully":
          state = true;
          stateValid = true;
          messageText = "Gutschein erfolgreich eingelöst.";
          break;

        case "Voucher not valid yet":
          state = false;
          messageText = "Dein Gutschein ist noch nicht Gültig.";
          break;

        case "Voucher expired":
          state = false;
          messageText = "Der Gutschein ist abgelaufen.";
          break;

        case "Voucher not found":
          state = false;
          messageText = "Der Gutschein konnte nicht gefunden werden.";
          break;

        case "Voucher redemption limit exceeded":
          state = false;
          messageText = " Der Gutschen wurde schon verwendet.";
          break;

        case "No matching items for voucher":
          state = false;
          messageText = "Dieser Gutschein gilt nicht für die ausgewählte Kategorie.";
          break;
        case "Product not in cart":
          state = false;
          messageText = "Dieser Gutschein gilt für ein Produkt, das sich nicht in Ihrem Warenkorb befindet.";
          break;
        case "Voucher Already Used":
          state = false;
          messageText = "Dieser Gutschein wurde von dir bereits eingelöst und kann nicht erneut verwendet werden.";
          break;
        default:
          messageText = "Der Gutschein konnte nicht eingelöst werden.";
      }
      setVoucherApplied({
        state: state,
        newTotal: data.newTotal,
        message: messageText,
        discountAmount: data.discountAmount,
        stateValid: stateValid
      });

    } catch (error) {
      console.error("Error applying voucher:", error);
    }
  }


  if (message) {
    return <Message message={message} />;
  }

  if (cart.length === 0) {
    window.location.href = "/";
  }


  console.log(cart)

  return (
    <div className="   w-full border rounded-lg border-black h-[32rem]">
      <div className=" ">
        <div className="flex flex-row items-center justify-between pl-5 pt-3">
          <div className="flex items-center  gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 21 21" fill="#000000"><g fill="none" fillRule="evenodd"><path stroke="#000000" strokeLinecap="round" strokeLinejoin="round" d="M5 6.5h12.5l-1.586 5.55a2 2 0 0 1-1.923 1.45h-6.7a2 2 0 0 1-1.989-1.78L4.5 4.5h-2" /><g fill="#000000" transform="translate(2 4)"><circle cx="5" cy="12" r="1" /><circle cx="13" cy="12" r="1" /></g></g></svg>
            <h1 className="text-xl relative top-1">Dein Warenkorb</h1>
          </div>

          <span className="pr-5">{cart.length} Artikel</span>
        </div>
        <div className="flex justify-center">
          <hr className="w-[90%]" />
        </div>
        <div>
          <table className=" w-full border-separate border-spacing-y-3">
            <thead>
              <tr className="">
                <th className="p-2 text-left"></th>
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Preis</th>
                <th className="pl-8 text-left">Qty</th>
                <th className="p-2 text-left">Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, index) => (
                <tr key={index} className="border-b">
                  <td className="p-2">
                    <img
                      className="h-12 w-16 rounded object-cover"
                      src={item.image}
                      alt={item.name}
                    />
                  </td>
                  <td className="p-2">{item.name}</td>
                  <td className="p-2">{item.price}€</td>
                  <td className="mt-[11px] flex items-center gap-2 p-2">
                    <button
                      className="flex size-6 items-center justify-center rounded-full bg-red-500 font-bold text-white"
                      onClick={() => updateQuantity(item.name, -1)}
                    >
                      -
                    </button>
                    {item.quantity}
                    <button
                      className="flex size-6 items-center justify-center rounded-full bg-green-500 font-bold text-white"
                      onClick={() => updateQuantity(item.name, 1)}
                    >
                      +
                    </button>
                  </td>
                  <td className="p-2">
                    {new Decimal(item.price).times(item.quantity).toFixed(2)}€
                  </td>
                  <td className="p-2">

                    <svg
                      onClick={() => removeFromCart(item.name)}
                      className="size-[15px] fill-[#8e8e8e]"
                      viewBox="0 0 448 512"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M135.2 17.7C140.6 6.8 151.7 0 163.8 0H284.2c12.1 0 23.2 6.8 28.6 17.7L320 32h96c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 96 0 81.7 0 64S14.3 32 32 32h96l7.2-14.3zM32 128H416V448c0 35.3-28.7 64-64 64H96c-35.3 0-64-28.7-64-64V128zm96 64c-8.8 0-16 7.2-16 16V432c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16V432c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16zm96 0c-8.8 0-16 7.2-16 16V432c0 8.8 7.2 16 16 16s16-7.2 16-16V208c0-8.8-7.2-16-16-16z"></path>
                    </svg>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-center">
          <hr className="w-[90%]" />
        </div>
        <div className="flex flex-col">
          {voucherApplied.stateValid ? (
            <>
              <div className="flex flex-row justify-between w-full pl-3">
                <h2 className="text-sm">
                  Zwischensumme nach Gutschein
                </h2>

                <span className="text-sm font-semibold pr-3">
                  {voucherApplied.newTotal} €
                </span>
              </div>

              <div className="flex flex-row justify-between w-full pl-3">
                <h2 className="text-sm">
                  Zwischensumme vor Gutschein
                </h2>

                <span className="text-sm font-semibold pr-3">
                  {Number(voucherApplied.newTotal) +
                    Number(voucherApplied.discountAmount)} €
                </span>
              </div>
            </>
          ) : (
            <div className="flex justify-between w-full pl-3">
              <h2 className="text-sm">
                Zwischensumme
              </h2>

              <span className="text-sm font-semibold pr-3">
                {totalValue} €
              </span>
            </div>
          )}

        </div>
        <div className="flex justify-center">
          <hr className="w-[90%]" />
        </div>
        <div>
          <div className="pl-3">
            <h3 className="text-sm"> Discount</h3>
          </div>

        </div>
        <div className=" flex flex-col items-center gap-1 h-[7rem] pl-4 pr-4">

          <div className={showVoucherMessage ? "hidden" : "block"} >
            {hasValidVoucher ?
              (
                <div className={`flex flex-row justify-center items-center gap-2`}>
                  <BadgePercent color="#899499" size={18} />

                  <span className="text-xs text-[#899499]"> {voucher?.voucherType === "total"
                    ? "Du hast einen Gutschein, der für den ganzen Warenkorb gültig ist."
                    : voucher?.voucherType === "product"
                      ? `Du hast einen Gutschein für ${voucher.discountedGroup}.`
                      : voucher?.voucherType === "category"
                        ? `Du hast einen Gutschein für die Kategorie ${voucher.discountedGroup}`
                        : ""
                  }<br /><span className={`  ${voucherApplyNotReady ? "text-red-400 font-semibold " : "text-[#899499]"}`}>Klicke bei der Bestellübersicht auf „Gutschein einlösen“, um ihn anzuwenden.</span></span>

                </div>
              )
              :
              (
                <div className={` flex flex-row items-center gap-2`}>
                  <BadgePercent color="#899499" size={18} />
                  <span className="text-xs text-[#899499]">Aktuell ist kein Gutschein zum Einlösen verfügbar.</span>
                </div>
              )}
          </div>
          {showVoucherMessage && (
            <div className="flex flex-row items-center gap-2 h-[1rem] mt-1">
              {voucherApplied.state ? (
                <CircleCheck color="#16a34a" size={18} />
              ) : (
                <CircleAlert color="#dc2626" size={18} />
              )}

              <span
                className={`text-xs whitespace-pre-line ${voucherApplied.state
                  ? "text-green-600"
                  : "text-red-600"
                  }`}
              >
                {voucherApplied.message}
              </span>
            </div>
          )}









          <div className="flex flex-col items-center  ">

            <button
              onClick={handleVoucherApply}
              type="button"
              className="rounded bg-gray-700 px-6 py-2  font-bold text-white hover:bg-gray-600 absolute mt-3"
            >
              Gutschein einlösen
            </button>
          </div>
        </div>
      </div>


    </div>
  );
}

