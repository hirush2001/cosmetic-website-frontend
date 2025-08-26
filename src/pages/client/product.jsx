/*
import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../../components/productCard";

export default function ProductPage(){
    const [products, setProducts] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState("");
    useEffect(
        ()=>{
            if(isLoading){
                axios.get(import.meta.env.VITE_BACKEND_URL + "/products").then(
                    (res)=>{                       
                        setProducts(res.data)
                        setIsLoading(false)
                    }
                )   
            }
        },[isLoading]
    )

    return (

      
        
        <div className="w-full min-h-screen flex flex-wrap justify-center gap-6 p-6 bg-gradient-to-br from-white via-purple-50 to-purple-100">
             
 <input
  type="text"
  placeholder="Search..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="w-full h-[32px] px-2 border rounded-md mb-4 text-sm"

/>
            {
                products.map((product)=>{
                    return(
                        <ProductCard key={product.productId} product={product}/>
                    )
                })
            }


            
        </div>

       
    )
}
*/
import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../../components/productCard";
export default function ProductPage() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
  
    useEffect(() => {
      if (isLoading) {
        axios
          .get(import.meta.env.VITE_BACKEND_URL + "/products")
          .then((res) => {
            setProducts(res.data);
            setIsLoading(false);
          });
      }
    }, [isLoading]);
  
    // Filter products based on search term
    const filteredProducts = products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  
    return (
      <div className="w-full min-h-screen flex flex-wrap justify-center gap-6 p-6 bg-gradient-to-br from-white via-purple-50 to-purple-100">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full h-[32px] px-2 border rounded-md mb-4 text-sm"
        />
  
        {filteredProducts.map((product) => (
          <ProductCard key={product.productId} product={product} />
        ))}
      </div>
    );
  }
  