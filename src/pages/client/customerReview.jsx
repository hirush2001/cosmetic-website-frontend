/*
import React, { useState } from "react";
import axios from "axios";

export default function ReviewForm() {
  const [form, setForm] = useState({
    name: "",
    comment: "",
    rating: 1,
    img: null,
  });

  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "img") {
      const file = files[0];
      setForm({ ...form, img: file });
      setPreview(URL.createObjectURL(file));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("comment", form.comment);
    formData.append("rating", form.rating);
    if (form.img) {
      formData.append("img", form.img);
    }
   
    try {
      const token = localStorage.getItem("token");
      const baseURL = (import.meta.env.VITE_BACKEND_URL || "").replace(/\/?$/, "/");
      const res = await axios.post(baseURL + "reviews", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
    
      setMessage(res.data.message || "Review submitted!");
      setForm({ name: "", comment: "", rating: 1, img: null });
      setPreview(null);
    } catch (error) {
      console.error(error);
      setMessage(error.response?.data?.message || error.message || "Failed to submit review");
    }
    
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white shadow-md rounded-xl">
      <h2 className="text-xl font-bold mb-4">Submit a Review</h2>
      {message && <p className="mb-3 text-green-600">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          className="w-full p-2 border rounded-lg"
          required
        />




        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
}
*/

import React, { useState } from "react";
import axios from "axios";

export default function ReviewForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);

    try {
      const token = localStorage.getItem("token");
      const baseURL = (import.meta.env.VITE_BACKEND_URL || "").replace(/\/?$/, "/");
      const res = await axios.post(baseURL + "reviews", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setMessage(res.data.message || "Review submitted!");
      setName("");
    } catch (error) {
      console.error(error);
      setMessage(error.response?.data?.message || error.message || "Failed to submit review");
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-white shadow-md rounded-xl">
      <h2 className="text-xl font-bold mb-4">Submit a Review</h2>
      {message && <p className="mb-3 text-green-600">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
          className="w-full p-2 border rounded-lg"
          required
        />


        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
}
