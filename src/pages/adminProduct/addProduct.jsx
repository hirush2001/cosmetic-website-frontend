import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import mediaUpload from "../../utils/mediaUpload";

export default function AddProduct() {
  
  const [productId, setProductId] = useState("");
  const [name, setName] = useState("");
  const [altName, setAltName] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([]);
  const [lablledPrice, setLablledPrice] = useState(0);
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);

  const navigate = useNavigate(); 

  
  async function handleSubmit() {
    const token = localStorage.getItem("token");
    if (token == null) {
      toast.error("Please login first");
      return;
    }

    if (images.length <= 0) {
      toast.error("Please select at least one image");
      return;
    }

    const promisesArray = [];
    for (let i = 0; i < images.length; i++) {
      promisesArray[i] = mediaUpload(images[i]);
    }

    try {
      const imageUrls = await Promise.all(promisesArray);
      console.log(imageUrls);

      const altNameArray = altName.split(",");
      const product = {
        productId: productId,
        name: name,
        altName: altName, 
        description: description,
        img : imageUrls,
        lablledPrice: lablledPrice,
        price: price
      };

      await axios.post(
        import.meta.env.VITE_BACKEND_URL + "/products",
        product,
        {
          headers: {
            Authorization: "Bearer " + token
          }
        }
      ).then(() => {
        toast.success("Product added successfully");
        navigate("/admin/products");
      }).catch((e) => {
        toast.error(e.response?.data?.message || "An error occurred");
      });

    } catch (e) {
      console.log(e);
    }
  }
  

 

  function handleCancel() {
    
    setProductId("");
    setName("");
    setAltName("");
    setDescription("");
    setLablledPrice("");
    setPrice("");
    setImages([]);
  
    toast.error("Product cancle successfully");
        navigate("/admin/products");
   
  }
  

  return (
<div className="w-full min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-purple-100 via-white to-purple-100 p-8">

<h1 className="text-4xl font-extrabold text-purple-800 mb-8">Add Products</h1>

<input
  type="text"
  placeholder="Enter Product ID"
  onChange={(e) => setProductId(e.target.value)}
  value={productId}
  className="w-[320px] h-[50px] border border-purple-300 rounded-3xl shadow-lg my-5 px-5 text-purple-900 placeholder-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-300 transition"
/>

<input
  type="text"
  placeholder="Enter Product Name"
  onChange={(e) => setName(e.target.value)}
  value={name}
  className="w-[320px] h-[50px] border border-purple-300 rounded-3xl shadow-lg my-5 px-5 text-purple-900 placeholder-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-300 transition"
/>

<input
  type="text"
  placeholder="Enter Alternate Name"
  onChange={(e) => setAltName(e.target.value)}
  value={altName}
  className="w-[320px] h-[50px] border border-purple-300 rounded-3xl shadow-lg my-5 px-5 text-purple-900 placeholder-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-300 transition"
/>

<textarea
  placeholder="Enter Description"
  onChange={(e) => setDescription(e.target.value)}
  value={description}
  className="w-[320px] h-[120px] border border-purple-300 rounded-3xl shadow-lg my-5 px-5 py-3 text-purple-900 placeholder-purple-400 resize-none focus:outline-none focus:ring-4 focus:ring-purple-300 transition"
/>

<input
  type="number"
  placeholder="Enter Labelled Price"
  onChange={(e) => setLablledPrice(Number(e.target.value))}
  value={lablledPrice}
  className="w-[320px] h-[50px] border border-purple-300 rounded-3xl shadow-lg my-5 px-5 text-purple-900 placeholder-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-300 transition"
/>

<input
  type="number"
  placeholder="Enter Price"
  onChange={(e) => setPrice(Number(e.target.value))}
  value={price}
  className="w-[320px] h-[50px] border border-purple-300 rounded-3xl shadow-lg my-5 px-5 text-purple-900 placeholder-purple-400 focus:outline-none focus:ring-4 focus:ring-purple-300 transition"
/>

<input
  type="file"
  multiple
  onChange={(e) => setImages(Array.from(e.target.files))}
  className="w-[320px] h-[50px] border border-purple-300 rounded-3xl shadow-lg my-5 px-5 py-2 text-purple-900 placeholder-purple-400 cursor-pointer focus:outline-none focus:ring-4 focus:ring-purple-300 transition"
/>

<div className="flex gap-8 mt-6">
  <button
    onClick={handleSubmit}
    className="w-[140px] h-[50px] bg-red-600 hover:bg-red-700 text-white font-bold rounded-3xl shadow-lg transition-transform duration-200 hover:scale-105 cursor-pointer"
  >
    Submit
  </button>

  <button
    onClick={handleCancel}
    className="w-[140px] h-[50px] bg-green-600 hover:bg-green-700 text-white font-bold rounded-3xl shadow-lg transition-transform duration-200 hover:scale-105 cursor-pointer"
  >
    Cancel
  </button>
</div>
</div>

  );
}
