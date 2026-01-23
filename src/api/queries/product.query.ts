import { useQuery } from "@tanstack/react-query";
import { fetchProductByID, fetchProducts } from "../services/product.services";
import { useAppDispatch } from "../../stores/hooks";
import useSyncDataStore from "../../hooks/useSyncDataStore";
import { setProducts, type TProductSlice } from "../../stores/slices/productSlice";
import type { TApiResoponse } from "../../types/apiResponseType";
import type { TProduct } from "../../types/productType";

// export const useFetchProducts = ({ search, category }: { search: string , category: string  }) => useSyncDataStore<TProductSlice>({
//     queryKey: ["all-products", "filtered-products"],
//     queryFn:  () => fetchProducts({ search, category })  ,

// })

export const useFetchProducts = ({ search, category }: { search: string, category: string }) => useSyncDataStore<TProductSlice>({
    queryKey: ["all-products", "filtered-products"],
    queryFn: async () => {
        const response = await fetchProducts({ search, category })
        return response;
    },
    action: setProducts
})

export const useFetchProductByID = (id:string) => useSyncDataStore<TProduct>({
    queryKey: [`product-by-id-${id}`],
    queryFn: async () => {
        const response = await fetchProductByID(id)
        return response;
    }
})