import { useSearchParams } from "react-router-dom"
import ProductCard from "../components/ProductCard"
import { useFetchProducts } from "../api/queries/product.query"
import SkeletonProductCard from "../components/SkeletonProductCard"

import { useEffect, useState } from "react"
import { useFetchProductCategories } from "../api/queries/category.query"
import { useQueryClient } from "@tanstack/react-query"
import { useAppSelector } from "../stores/hooks"

function ProductListPage(){
     
    const [searchParams, setSearchParams] = useSearchParams()
    const [query,setQuery] = useState(searchParams.get("search")??"")
    const [category,setCategory] = useState(searchParams.get("category")??"all")
    const {isFetching} = useFetchProducts({search:query,category:category})
    const products = useAppSelector((state)=>state.products.products)
    // const total = useAppSelector((state)=>state.products.total)

    const categoriesData = useFetchProductCategories()
    const queryClient = useQueryClient()
    useEffect(()=>{
        const idx = setTimeout(()=>queryClient.invalidateQueries({queryKey: ["all-products","filtered-products"]}),500)
        return ()=>clearTimeout(idx)
    },[category,query])
    return <>
    <div>
            <form className="flex gap-2">
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2">
                        Product Name
                    </label>
                    <input
                        onChange={(e) => {
                            setCategory("all")
                            setQuery(e.target.value)
                            setSearchParams({search: e.target.value})
                        }}
                        value={query??""}
                        className="shadow appearance-none border  rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                    />
                </div>

                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2">
                        Category
                    </label>
                    <select value={category} onChange={(e) => {
                        setQuery("")
                        setCategory(e.target.value)
                        setSearchParams({category: e.target.value})
                    }}>
                        <option value="all">All</option>
                        {categoriesData.data?.data.map(category => <option value={category}>{category}</option>)}

                    </select>
                </div>
            </form>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {isFetching ?
                <>
                    <SkeletonProductCard />
                    <SkeletonProductCard />
                    <SkeletonProductCard />
                </>
                :
                // <p>{JSON.stringify(products)}</p>
               products.map(product => {
                    return <ProductCard product={product} key={product.id} />
                })

            }
        </div>
    </>
}
export default ProductListPage