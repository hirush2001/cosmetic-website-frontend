
import axios from "axios"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import { useParams } from "react-router-dom"
import ImageSlider from "../../components/imageSlider"
import Loading from "../../components/loading"
import { getCart, addToCart } from "../../utils/cart.js"
import { useNavigate } from "react-router-dom"
import ReviewForm from "./customerReview.jsx";


export default function ProductOverview() {
    const params = useParams()
    const productId = params.id
    const [status, setStatus] = useState("loading")
    const [product, setProduct] = useState(null)
    const navigate = useNavigate();
    
    useEffect(
        () => {
            axios.get(import.meta.env.VITE_BACKEND_URL + "/products/" + productId)
                .then((response) => {
                    console.log(response.data)
                    setProduct(response.data)
                    setStatus("success")
                }).catch(
                    (error) => {
                        console.log(error)
                        
                        setStatus("error")
                        toast.error("Error fetching product details")
                    }
                )
        }
            , []
    )

    return (
        <>
            {
                status == "success" && (
            <div className="w-full min-h-screen flex flex-col lg:flex-row items-start justify-center bg-gradient-to-br from-white via-purple-50 to-purple-100 p-6">
                     
    <div className="w-full lg:w-[50%] flex justify-center items-center p-4">
        <ImageSlider images={product.img} />
    </div>

    <div className="w-full lg:w-[50%] flex flex-col items-center justify-center p-6">
        <h1 className="w-full text-center text-4xl font-bold text-purple-800 mb-2">
            {product.name}
            {
                product.altName.map((altName, index) => (
                    <span key={index} className="text-2xl text-gray-700 mx-1">| {altName}</span>
                ))
            }
        </h1>

        <h2 className="w-full text-center my-2 text-md text-red-500 font-medium">
            {product.productId}
        </h2>

        <p className="w-full text-center my-4 text-base text-gray-800 leading-relaxed">
            {product.description}
        </p>

        {
            product.lablledPrice > product.price ? (
                <div className="flex items-center justify-center my-4">
                    <span className="text-3xl text-red-500 line-through mr-4">
                        Rs. {product.lablledPrice.toFixed(2)}
                    </span>
                    <span className="text-4xl font-bold text-green-600">
                        Rs. {product.price.toFixed(2)}
                    </span>
                </div>
            ) : (
                <span className="text-4xl font-bold text-green-600 my-4">
                    Rs. {product.price.toFixed(2)}
                </span>
            )
                            }
                            

        <div className="w-full flex flex-wrap justify-center items-center mt-6 gap-4">
            <button
                className="w-[200px] h-[50px] bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-2xl shadow-md transition duration-300"
                onClick={() => {
                    console.log("Old Cart")
                    console.log(getCart())
                    addToCart(product, 1)
                    console.log("New cart")
                    console.log(getCart())
                }}
            >
                Add to Cart
            </button>

            <button
                className="w-[200px] h-[50px] bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-2xl shadow-md transition duration-300"
                onClick={() => {
                    navigate("/checkout", {
                        state: {
                            cart: [
                                {
                                    productId: product.productId,
                                    name: product.name,
                                    img: product.img[0],
                                    price: product.price,
                                    labelledPrice: product.labelledPrice,
                                    qty: 1,
                                },
                            ],
                        },
                    });
                }}
            >
                Buy
                  </button>
                  <ReviewForm/>
                </div>
                
              </div>
             
            </div>
             

                )}
            {
                status == "loading" && <Loading />
            }
        </>
    );
}


