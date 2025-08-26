import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link, useNavigate,useLocation } from "react-router-dom";
import mediaUpload from "../../utils/mediaUpload";

export default function EditProduct() {
  
  const location = useLocation()
  const [productId, setProductId] = useState(location.state.productId);
  const [name, setName] = useState(location.state.name);
  const [altName, setAltName] = useState(location.state.altName.join(","));
  const [description, setDescription] = useState(location.state.description);
  const [images, setImages] = useState([]);
  const [lablledPrice, setLablledPrice] = useState(location.state.lablledPrice);
  const [price, setPrice] = useState(location.state.price);
  const [stock, setStock] = useState(0);

  
  
  console.log(location)

  const navigate = useNavigate(); 

  /*
  async function EditProduct() {
    const token = localStorage.getItem("token");
    if (token == null) {
      toast.error("Please login first");
      return;
    }

    let imageUrls = location.state.images;

    const promisesArray = [];
    for (let i = 0; i < images.length; i++) {
      promisesArray[i] = mediaUpload(images[i]);
    }

    try {
      if (images.length > 0) {
        imageUrls = await Promise.all(promisesArray);
        
      }
      console.log(imageUrls);
      const altNameArray = altName.split(",");
      const product = {
        productId: productId,
        name: name,
        altName: altName, 
        description: description,
        lablledPrice: lablledPrice,
        price: price
      };

      await axios.put(
        import.meta.env.VITE_BACKEND_URL + "/products/",+productId,product,
        {
          headers: {
            Authorization: "Bearer " + token
          }
        }
      ).then(() => {
        toast.success("Product updated successfully");
        navigate("/admin/products");
      }).catch((e) => {
        toast.error(e.response?.data?.message || "An error occurred");
      });

    } catch (e) {
      console.log(e);
    }
  }
*/
  
async function EditProduct() {
  const token = localStorage.getItem("token");
  if (!token) {
    toast.error("Please login first");
    return;
  }

  try {
    let imageUrls = location.state.images;

    // Upload new images if any
    if (images.length > 0) {
      const promisesArray = images.map(image => mediaUpload(image));
      imageUrls = await Promise.all(promisesArray);
    }

    console.log(imageUrls);

    const altNameArray = altName.split(",");

    const product = {
      productId: productId,
      name: name,
      altName: altNameArray,
      description: description,
      img: imageUrls,
      lablledPrice: lablledPrice,
      price: price
    };

    await axios.put(
      `${import.meta.env.VITE_BACKEND_URL}/products/${productId}`,
      product,
      {
        headers: {
          Authorization: "Bearer " + token
        }
      }
    );

    toast.success("Product updated successfully");
    navigate("/admin/products");

  } catch (e) {
    console.error(e);
    toast.error(e.response?.data?.message || "An error occurred");
  }
}

  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-green-600">
      <input
        type="text"
        disabled
        placeholder="Enter Product ID"
        onChange={(e) => setProductId(e.target.value)}
        value={productId}
        className="w-[300px] h-[50px] border rounded-[30px] shadow-xl my-[20px]"
      />
      <input
        type="text"
        placeholder="Enter Product Name"
        onChange={(e) => setName(e.target.value)}
        value={name}
        className="w-[300px] h-[50px] border rounded-[30px] shadow-xl my-[20px]"
      />
      <input
        type="text"
        placeholder="Enter Alternate Name"
        onChange={(e) => setAltName(e.target.value)}
        value={altName}
        className="w-[300px] h-[50px] border rounded-[30px] shadow-xl my-[20px]"
      />
      <textarea
        placeholder="Enter Description"
        onChange={(e) => setDescription(e.target.value)}
        value={description}
        className="w-[300px] h-[100px] border rounded-[30px] shadow-xl my-[20px] p-[10px]"
      />
      <input
        type="number"
        placeholder="Enter Labelled Price"
        onChange={(e) => setLablledPrice(Number(e.target.value))}
        value={lablledPrice}
        className="w-[300px] h-[50px] border rounded-[30px] shadow-xl my-[20px]"
      />
      <input
        type="number"
        placeholder="Enter Price"
        onChange={(e) => setPrice(Number(e.target.value))}
        value={price}
        className="w-[300px] h-[50px] border rounded-[30px] shadow-xl my-[20px]"
      />
      <input
        type="file"
        multiple
        onChange={(e) => setImages(Array.from(e.target.files))}
        className="w-[300px] h-[50px] border rounded-[30px] shadow-xl my-[20px] p-[10px]"
      />
      <button
        onClick={EditProduct}
        className="w-[300px] h-[50px] border rounded-[30px] shadow-xl my-[20px] cursor-pointer"
      >
        Update
      </button>
    </div>
  );
}
