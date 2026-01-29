import { useState } from "react"
export default function ProductCard({ title, image , price}) {
const [cartCount, setCartCount] = useState(0)
  const handleClick = (cartCount) => {
    setCartCount(cartCount => cartCount + 1)
  }

    return (
        <div className="h-64 w-full flex flex-col items-center justify-center bg-white mt-12 mb-5 pb-5">
            <img className="w-full h-full object-contain border-1 rounded-xl " src={image} alt="" />
             <div className="p-3 text-center">
             <h1 className="text-black text-center text-sm font-medium line-clamp-2 ">{title}</h1>
              <h1 className="text-black text-center text-sm font-medium line-clamp-2 ">{price}$</h1>
             <button onClick={handleClick} className="border-1 rounded-l bg-green-200 hover:text-lg">ADD</button>
           
            </div>
        </div>
    )
}
