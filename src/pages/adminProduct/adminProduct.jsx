import { useEffect, useState } from "react"
import { sampleProduct } from "../../assets/sampledata.js"
import axios from "axios"
import { Link, useNavigate } from "react-router-dom";
import { IoTrashBin ,} from "react-icons/io5";
import { FaEdit } from "react-icons/fa";
import toast from "react-hot-toast";

export default function AdminProduct() {

    const [products, setProduct] = useState(sampleProduct)
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (isLoading == true)
        {
        axios.get(import.meta.env.VITE_BACKEND_URL + "/products").then((res) => {
            console.log(res.data);
            setProduct(res.data)
            setIsLoading(false);
        });
    }
    }, [isLoading]
    );
    
    function delteProduct(productId) {
        const token = localStorage.getItem("token");
        if (token == null) {
            toast.error("Please login first")
            return
        }
        axios.delete(import.meta.env.VITE_BACKEND_URL + "/products/" + productId, {
            headers: {
                "Authorization": "Bearer " +token
            }
        }).then(() => {
            toast.success("Product deleted successfully")
            setIsLoading(true)
        }).catch((e) => {
            toast.error(e.response.data.message)
            
        })
    }
    return (
<div className="w-full h-full bg-gradient-to-br from-purple-100 via-purple-50 to-pink-50 max-h-full overflow-y-auto p-6">
  <div className="w-full max-w-7xl mx-auto border-2 border-purple-400 relative rounded-lg shadow-md bg-white/95 backdrop-blur-sm">
    
    <Link 
      to="/admin/add-product" 
      className="absolute top-5 right-5 text-3xl font-bold text-white bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 rounded-full w-12 h-12 flex justify-center items-center shadow-md transition"
      aria-label="Add Product"
    >
      +
    </Link>

    {isLoading ? (
      <div className="flex justify-center items-center h-[400px]">
        <div className="w-12 h-12 border-4 border-purple-200 border-t-pink-300 rounded-full animate-spin"></div>
      </div>
    ) : (
      <table className="w-full text-center border-collapse rounded-lg overflow-hidden shadow-sm">
        <thead className="bg-purple-200 text-purple-800 font-semibold text-lg">
          <tr>
            <th className="py-3 px-6 border-r border-purple-300">Product Id</th>
            <th className="py-3 px-6 border-r border-purple-300">Name</th>
            <th className="py-3 px-6 border-r border-purple-300">Img</th>
            <th className="py-3 px-6 border-r border-purple-300">Labelled Price</th>
            <th className="py-3 px-6 border-r border-purple-300">Price</th>
            <th className="py-3 px-6">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item, index) => (
            <tr 
              key={index} 
              className={`${
                index % 2 === 0 ? 'bg-purple-50' : 'bg-pink-50'
              } hover:bg-pink-100 transition-colors cursor-default`}
            >
              <td className="py-3 px-6 border-r border-purple-200 text-purple-700">{item.productId}</td>
              <td className="py-3 px-6 border-r border-purple-200 text-purple-700">{item.name}</td>
              <td className="py-3 px-6 border-r border-purple-200">
                <img src={item.img[0]} alt={item.name} className="w-12 h-12 object-cover rounded-md mx-auto" />
              </td>
              <td className="py-3 px-6 border-r border-purple-200 text-pink-500 font-semibold">{item.lablledPrice}</td>
              <td className="py-3 px-6 border-r border-purple-200 text-pink-500 font-semibold">{item.price}</td>
              <td className="py-3 px-6 text-purple-700">
                <div className="flex justify-center items-center gap-5">
                  <IoTrashBin
                    onClick={() => delteProduct(item.productId)}
                    className="cursor-pointer text-2xl text-pink-400 hover:text-pink-600 transition"
                    title="Delete Product"
                  />
                  <FaEdit
                    onClick={() => navigate("/admin/edit-product", { state: item })}
                    className="cursor-pointer text-2xl text-purple-400 hover:text-purple-600 transition"
                    title="Edit Product"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
</div>



    )
}