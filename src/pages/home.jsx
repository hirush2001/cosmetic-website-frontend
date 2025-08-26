import { Routes,Route } from "react-router-dom"
import Header from "../components/header"
import ProductPage from "./client/product"
import ProductOverview from "./client/productOverview"
import CartPage from "./client/cart"
import CheckoutPage from "./client/checkout"
import Reviews from "./client/customerReview"

export default function Home() {
    return (
<div className="w-full h-screen flex flex-col items-center bg-gradient-to-br from-white via-purple-50 to-purple-100 text-gray-800">
    <Header />

    <div className="w-full flex-1 flex justify-center items-start overflow-y-auto px-4 py-6">
        
            <Routes path="/">
                <Route path="/" element={<h1 className="text-3xl font-semibold text-purple-800">Home</h1>} />
                <Route path="/product" element={<ProductPage />} />
                <Route path="/about" element={<h1 className="text-3xl font-semibold text-purple-800">About</h1>} />
                <Route path="/contact" element={<h1 className="text-3xl font-semibold text-purple-800">Contact</h1>} />
                <Route path="/reviews" element={<Reviews/>} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/overview/:id" element={<ProductOverview />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                    
            </Routes>
        
    </div>
</div>

    )
}