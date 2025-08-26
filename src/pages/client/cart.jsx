import { useState } from "react";
import { getCart,addToCart,removeFromCart, getTotal } from "../../utils/cart.js";
import { BiMinus, BiPlus, BiTrash } from "react-icons/bi";
import { Link } from "react-router-dom";

export default function CartPage() {

    const [cart,setCart] = useState(getCart())
    return (
      
<div className="w-full min-h-screen flex flex-col items-center pt-6 px-4 relative bg-gradient-to-br from-white via-purple-50 to-purple-100">

{/* Checkout Box */}
<div className="w-[220px] h-[100px] shadow-2xl absolute top-4 right-4 bg-white/80 backdrop-blur-md rounded-xl p-4 flex flex-col justify-center items-center gap-2">
    <p className="text-lg text-purple-800 font-bold">
        Total:
        <span className="text-green-600 font-extrabold mx-1">
            Rs. {getTotal().toFixed(2)}
        </span>
    </p>
    <Link
        to="/checkout"
        state={{ cart: cart }}
        className="w-full text-center bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition duration-300"
    >
        Checkout
    </Link>
</div>

{/* Cart Items */}
{
    cart.map((item) => (
        <div
            key={item.productId}
            className="w-full max-w-[600px] my-4 h-[110px] rounded-3xl bg-white shadow-lg flex flex-row relative justify-between items-center p-4"
        >
            {/* Image */}
            <img
                src={item.image}
                alt={item.name}
                className="w-[100px] h-[100px] object-cover rounded-2xl border"
            />

            {/* Info */}
            <div className="w-[250px] h-full flex flex-col justify-center items-start px-4">
                <h1 className="text-lg font-semibold text-purple-800">{item.name}</h1>
                <h2 className="text-sm text-gray-500">{item.productId}</h2>
                {
                    item.labelledPrice > item.price ? (
                        <div>
                            <span className="text-sm text-gray-400 line-through mr-2">
                                Rs. {item.labelledPrice.toFixed(2)}
                            </span>
                            <span className="text-sm font-bold text-green-600">
                                Rs. {item.price.toFixed(2)}
                            </span>
                        </div>
                    ) : (
                        <span className="text-sm font-bold text-green-600">
                            Rs. {item.price.toFixed(2)}
                        </span>
                    )
                }
            </div>

            {/* Quantity Controls */}
            <div className="flex flex-col justify-center items-center gap-2">
                <button
                    className="text-white bg-red-500 hover:bg-red-600 rounded-full p-2 transition"
                    onClick={() => {
                        addToCart(item, -1);
                        setCart(getCart());
                    }}
                >
                    <BiMinus />
                </button>
                <h1 className="text-lg font-semibold text-gray-800">{item.qty}</h1>
                <button
                    className="text-white bg-green-500 hover:bg-green-600 rounded-full p-2 transition"
                    onClick={() => {
                        addToCart(item, +1);
                        setCart(getCart());
                    }}
                >
                    <BiPlus />
                </button>
            </div>

            {/* Total */}
            <div className="text-right pr-2">
                <h1 className="text-xl font-semibold text-purple-700">
                    Rs. {(item.price * item.qty).toFixed(2)}
                </h1>
            </div>

            {/* Remove Button */}
            <button
                className="absolute top-2 right-[-35px] text-red-500 hover:text-white hover:bg-red-500 rounded-full p-2 transition"
                onClick={() => {
                    removeFromCart(item.productId);
                    setCart(getCart());
                }}
            >
                <BiTrash />
            </button>
        </div>
    ))
}
</div>

        
        
    )
}