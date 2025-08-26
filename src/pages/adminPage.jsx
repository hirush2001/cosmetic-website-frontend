import { Link, Route, Routes, useLocation } from "react-router-dom";
import AdminProduct from "./adminProduct/adminProduct";
import AddProduct from "./adminProduct/addProduct";
import EditProductPage from "./adminProduct/editProductPages";
import AdminOderPage from "./client/adminOrdersPage";
import Reviews from "./client/customerReview"
import GetUsers from "./client/Users";
import Orderdetails from "./client/adminOrdersPage";


export default function AdminPage() {
    const location = useLocation();
    const path = location.pathname;

    function getClass(name) {
        if (path.includes(name)) {
            return "bg-accent text-black p-4"
        } else {
            return "text-accent p-4"
        }
    }

    return (
        
        <div className="w-full h-screen flex">
            <div className="h-full w-[300px] text-accent font-bold px-4 gap-6 flex flex-col text-xl">
                <Link className={getClass("products")} to="/admin/products">Products</Link>
                <Link className={getClass("users")} to="/admin/users">Users</Link>
                <Link className={getClass("orders")} to="/admin/orders">Orders</Link>
                <Link className={getClass("reviews")} to="/admin/reviews">Reviews</Link>
            </div>
            <div className="h-full w-[calc(100%-300px)] bg-red-100 ">

                <Routes path="/*">
                    <Route path="/products" element={<AdminProduct/>} />
                    <Route path="/users" element={<GetUsers/>} /> 
                    <Route path="/orders" element={<AdminOderPage/>} />
                    <Route path="/reviews" element={<Reviews/>} />
                    <Route path="/add-product" element={<AddProduct />} />
                    <Route path="/edit-product" element={<EditProductPage />} />
                    <Route path="/view-orderdetails/:id" element={<Orderdetails />} />


                </Routes>

            </div>
        </div>
    )
}