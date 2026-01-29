import { useState } from "react"
import { useEffect } from "react"
import useFetch from "../hooks/useFetch"
import ProductCard from "../components/home/ProductCard"

export default function Home() {
    const { data: products, isLoading, isError } = useFetch("https://fakestoreapi.com/products")
    return (
        <>
    <p className="shadow-md transition bg-[#EBF4DD] rounded-xl mb-4 ">Products</p>
        <div className="grid grid-cols-4 gap-4 ">
            {isLoading && <h1>LOADING...</h1>}
            {isError && <h1>error while getting data</h1>}
            {products?.map(item => <ProductCard price={item.price} key={item.id} image={item.image} title={item.title} />)}
        </div>
        </>
    )
}