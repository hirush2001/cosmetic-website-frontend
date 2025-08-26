import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Orderdetails() {
  const { id } = useParams();     // get order ID from URL
  const [order, setOrder] = useState(null);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/orders/${id}`)
      .then(res => setOrder(res.data))
      .catch(err => console.error("Error fetching order:", err));
  }, [id]);

  return (
    <div className="w-full h-full bg-blue-400 p-6">
      <h1 className="text-2xl font-bold">Order Details</h1>
      {order ? (
        <>
          <p><strong>Customer:</strong> {order.customerName}</p>
          <p><strong>Total:</strong> Rs. {order.total}</p>
          <p><strong>Status:</strong> {order.status}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
