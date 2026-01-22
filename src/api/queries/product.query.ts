import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../services/product.services";
import { useAppDispatch } from "../../stores/hooks";
import useSyncDataStore from "../../hooks/useSyncDataStore";
import { setProducts, type TProductSlice } from "../../stores/slices/productSlice";
import type { TApiResoponse } from "../../types/apiResponseType";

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