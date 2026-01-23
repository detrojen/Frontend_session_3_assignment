import api from "../../api"
import type { TProductSlice } from "../../stores/slices/productSlice"
import type { TApiResoponse } from "../../types/apiResponseType"
import type { TProduct } from "../../types/productType"

export const fetchProducts =  ({ search, category }:{ search: string, category: string }) => {
    let url = "products"
    if(category!="all"){
        url += `/category/${category}`
    }else if(search !=""){
        url += `/search?q=${search}`
    }
    return api.get<TApiResoponse<TProductSlice>>(url)
}

export const fetchProductByID = (id:string)=>{
    return api.get<TApiResoponse<TProduct>>(`/product/${id}`)
}