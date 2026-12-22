import { Heart, Trash2, ShoppingCart } from "lucide-react";
import { useState, useEffect } from "react";
import { apiFetch } from "../../../../Auth/authApi";
import { useCart } from "../../../../CartContext";
import { apiConfig } from "../../../../config";
export default function MyWishlist() {
    const [wishlistData, setWishlistData] = useState([]);
    const [message, setMessage] = useState({
        text: "",
        type: ""
    });

    const { addToCart } = useCart();
    const fetchData = async () => {
        try {
            const response = await apiFetch(
                `${apiConfig.BASE_URL}${apiConfig.endpoints.getWishlist}`
            );

            if (response) {
                console.log(response)
                setWishlistData(response.productData);
            }
        } catch (error) {
            console.error("Error getting data", error);
        }
    };
    useEffect(() => {


        fetchData();
    }, []);
    const deleteFromWishlist = async (product) => {
        try {
            const deleteReq = await apiFetch(
                `${apiConfig.BASE_URL}${apiConfig.endpoints.deleteWishlist}?itemId=${product.id}`,
                {
                    method: "DELETE"
                }
            );

            if (deleteReq.message === "Deleted") {
                fetchData();
            } else {
                setMessage({
                    text: "Beim Entfernen des Produkts aus deiner Merkliste ist ein Fehler aufgetreten.",
                    type: "Error"
                });
                setTimeout(() => {
                    setMessage({
                        text: "",
                        type: ""
                    });
                }, 5000);
            }
        } catch (error) {
            console.error("Error deleting from wishlist", error);

            setMessage({
                text: "Beim Entfernen des Produkts aus deiner Merkliste ist ein Fehler aufgetreten.",
                type: "Error"
            });
            setTimeout(() => {
                setMessage({
                    text: "",
                    type: ""
                });
            }, 5000);
        }
    };
    const handleAddToCart = () => {
        wishlistData.forEach((product) => {
            const cartItem = {
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1,
                unit: product.unit,
                image: product.firstImage,
                category: product.type
            };

            addToCart(cartItem);
            deleteFromWishlist(product);
        });
    };
    return (
        <div className="w-full">

            <div className="mb-6 flex items-start justify-between">
                <div>
                    <h1 className="text-[28px] font-semibold text-gray-700">
                        Merkliste
                    </h1>

                    <p className="mt-1 text-[15px] text-gray-600">
                        Hier findest du alle Produkte, die du dir gemerkt hast.
                    </p>
                </div>

                <Heart
                    size={28}
                    strokeWidth={1.5}
                    className="mr-2 mt-3 text-[#5da52b]"
                />
            </div>
            {message.text && (
                <div
                    className={`mt-5 rounded-xl mb-1 p-3 text-sm ${message.type === "success"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                        }`}
                >
                    {message.text}
                </div>
            )}
            <div className="overflow-hidden rounded-xl border border-gray-200">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-200 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                            <th className="px-6 py-4">Produkt</th>
                            <th className="px-6 py-4">Preis</th>
                            <th className="px-6 py-4 text-center">Aktion</th>
                        </tr>
                    </thead>

                    <tbody>
                        {wishlistData?.length === 0 ? (
                            <tr>
                                <td colSpan="3">
                                    <div className="flex min-h-[180px] items-center justify-center px-6 text-center">
                                        <div>
                                            <Heart
                                                size={36}
                                                strokeWidth={1.4}
                                                className="mx-auto mb-3 text-gray-300"
                                            />

                                            <p className="text-lg font-medium text-gray-600">
                                                Deine Merkliste ist noch leer.
                                            </p>

                                            <p className="mt-1 text-sm text-gray-400">
                                                Produkte, die du dir merkst, werden hier angezeigt.
                                            </p>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            wishlistData?.map((product) => (
                                <tr
                                    key={product?.id}
                                    className="border-b border-gray-200"
                                >

                                    <td className="px-6 py-3">
                                        <div className="flex items-center gap-6">
                                            <div className="h-[68px] w-[80px] overflow-hidden rounded-lg border border-gray-200">
                                                <img
                                                    src={product?.firstImage}
                                                    alt={product?.name}
                                                    className="h-full w-full object-contain"
                                                />
                                            </div>

                                            <div>
                                                <h3 className="text-xl font-semibold text-gray-700">
                                                    {product?.name}
                                                </h3>

                                                <p className="mt-1 text-sm text-gray-600">
                                                    {product?.wishlistText}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Preis */}
                                    <td className="px-6 py-3 text-[15px] text-gray-700">
                                        € {product?.price} / {product?.unit}
                                    </td>

                                    {/* Aktion */}
                                    <td className="px-6 py-3">
                                        <div className="flex justify-center">
                                            <button
                                                type="button"
                                                onClick={() => deleteFromWishlist(product)}
                                                className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
                                            >
                                                <Trash2
                                                    size={19}
                                                    strokeWidth={1.6}
                                                />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>



            </div >

            <div className="mt-4 flex justify-end px-6 pb-4">
                <button
                    onClick={handleAddToCart}
                    type="button"
                    className="flex items-center gap-2 rounded-lg border border-[#8abb61] px-7 py-3 text-sm font-medium text-[#5da52b] hover:bg-[#f4faef]"
                >
                    <ShoppingCart
                        size={18}
                        strokeWidth={1.7}
                    />

                    In den Warenkorb
                </button>
            </div>
        </div>

    );
}
