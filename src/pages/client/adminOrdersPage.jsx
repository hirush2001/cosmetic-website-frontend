/*
import axios from "axios";
import { useEffect, useState } from "react"

export default function AdminOderPage(){
    const [Orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (isLoading) {
            const token = localStorage.getItem("token");
            if (!token) {
                alert("Please Login First");
                return;
            }
            axios.get(import.meta.env.VITE_BACKEND_URL + "/orders/", {
                headers: {
                    Authorization: "Bearer" + token,
                },
            })
                .then((res) => {
                    setOrders(res.data);
                    setIsLoading(false);
                }).catch((e) => {
                    alert("Error fetching orders: " + e.response?.message || "Unknown Error");
                    //setIsLoading(false);
                })
             }
        },
     [isLoading])
    
    return (
        <div>
        </div>
    )
}*/

import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function GetUsers() {
  const [orders, setOrders] = useState([]);
    const navigate = useNavigate();
  useEffect(() => {
    axios
      .get(import.meta.env.VITE_BACKEND_URL + "/orders")
      .then((res) => {
        setOrders(res.data);
      })
      .catch((err) => {
        console.log("Error fetching orders:", err);
      });
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Orders</h2>

      {orders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-5 border hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-semibold text-gray-700">
                  {order.customerName || "Unknown Customer"}
                </h3>
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full ${
                    order.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : order.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {order.status || "Pending"}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-2">
                <span className="font-medium">Order ID:</span> {order._id}
              </p>
              <p className="text-sm text-gray-500 mb-4">
                <span className="font-medium">Total:</span> Rs.{" "}
                {order.total || "0.00"}
              </p>
              <button
  onClick={() => navigate(`/view-orderdetails/${order._id}`)}
  className="w-full bg-purple-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition"
>
  View Details
</button>




            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center">No orders found</p>
      )}
    </div>
  );
}

