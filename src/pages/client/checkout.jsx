import { useState } from "react";
import toast from "react-hot-toast";

import { BiMinus, BiPlus, BiTrash } from "react-icons/bi";
import { Link, useLocation } from "react-router-dom";

export default function CheckoutPage() {

    const location = useLocation()
    
    const [cart, setCart] = useState(location.state?.cart || [])
    const [phoneNumber, setPhoneNumber] = useState("")
    const [address, setAddress] = useState("")
    
 function getTotal() {
    

    let total = 0;

   cart.forEach(item => {
    
       item+= item.price*item.qty
   });
    return total
    }
    function removeFromCart(index) {
        
    
        const newCart = cart.filter((item, i) => i !== index)
        setCart(newCart)
    }; 

    function changeQty(index, qty) {
        const newQty = cart[index].qty + qty;
        if (newQty <= 0) {
            removeFromCart(index)
            return
        
        } else {
            const newCart = [...cart]
            newCart[index].qty = newQty
            setCart(newCart)
        }

    }

    async function  PlaceOrder() {
        const token = localStorage.getItem("token")
        if (!token) {
            toast.error("Please login to place order")
            return
        }
        const oderInformation = {
            products: [],
            phone : phoneNumber,
            address : address
        }

        for (let i = 0; i < cart.length; i++){
            const item = {
                productId: cart[i].productId,
                qty:cart[i].qty
            }
            oderInformation.products[i]=item
        }
        try {
            const res = axios.post(import.meta.env.VITE_BACKEND_URL + "/orders", oderInformation, {
                header: {
                   Authorization:"Bearer"+token
               }
            })
            toast.success("Order success")
            console.log(res.data)
            
        } catch (err) {
            console.log(err)
            toast.error("Error placing order")
            return
        }
        
    }

    return (
      
<div className="w-full min-h-screen flex flex-col items-center pt-6 px-4 bg-gradient-to-br from-white via-purple-50 to-purple-100 relative">

{/* Checkout Summary Box */}
<div className="w-[400px] shadow-2xl absolute top-4 right-4 bg-white/80 backdrop-blur-md rounded-xl p-6 flex flex-col justify-center items-center gap-6">
    <p className="text-2xl text-purple-800 font-bold">
        Total:
        <span className="text-green-600 font-extrabold mx-2">
            Rs. {getTotal().toFixed(2)}
        </span>
    </p>

    <input
        type="text"
        placeholder="Phone Number"
        className="w-full h-[45px] px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-200"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
    />

    <input
        type="text"
        placeholder="Address"
        className="w-full h-[45px] px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-200"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
    />

    <button
        className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 cursor-pointer"
        onClick={() => {
            PlaceOrder;
        }}
    >
        Place Order
    </button>
</div>

{/* Cart Items */}
{
    cart.map((item, index) => (
        <div
            key={item.productId}
            className="w-full max-w-[600px] my-4 h-[110px] rounded-3xl bg-white shadow-lg flex flex-row relative justify-between items-center p-4"
        >
            {/* Image */}
            <img
                src={item.image}
                className="w-[100px] h-[100px] object-cover rounded-2xl border"
            />

            {/* Info */}
            <div className="w-[250px] h-full flex flex-col justify-center items-start px-4">
                <h1 className="text-lg text-purple-800 font-semibold">{item.name}</h1>
                <h2 className="text-sm text-gray-500 font-medium">{item.productId}</h2>
                {
                    item.labelledPrice > item.price ? (
                        <div>
                            <span className="text-sm mx-1 text-gray-400 line-through">Rs. {item.labelledPrice.toFixed(2)}</span>
                            <span className="text-sm mx-1 font-bold text-green-600">Rs. {item.price.toFixed(2)}</span>
                        </div>
                    ) : (
                        <span className="text-sm mx-1 font-bold text-green-600">Rs. {item.price.toFixed(2)}</span>
                    )
                }
            </div>

            {/* Qty Buttons */}
            <div className="w-[100px] flex flex-col justify-center items-center gap-2">
                <button
                    className="text-white bg-red-500 hover:bg-red-600 rounded-full p-2 text-xl transition"
                    onClick={() => changeQty(index, -1)}
                >
                    <BiMinus />
                </button>
                <h1 className="text-lg text-purple-800 font-semibold">{item.qty}</h1>
                <button
                    className="text-white bg-green-500 hover:bg-green-600 rounded-full p-2 text-xl transition"
                    onClick={() => changeQty(index, +1)}
                >
                    <BiPlus />
                </button>
            </div>

            {/* Item Total */}
            <div className="w-[200px] h-full flex flex-col justify-center items-end pr-4">
                <h1 className="text-xl text-purple-700 font-bold">
                    Rs. {(item.price * item.qty).toFixed(2)}
                </h1>
            </div>

            {/* Delete Button */}
            <button
                className="absolute top-2 right-[-35px] text-red-500 hover:bg-red-500 hover:text-white rounded-full p-2 transition"
                onClick={() => removeFromCart(index)}
            >
                <BiTrash />
            </button>
        </div>
    ))
}
</div>

        
        
    )
}