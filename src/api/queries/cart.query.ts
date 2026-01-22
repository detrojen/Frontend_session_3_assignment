import useSyncDataStore from "../../hooks/useSyncDataStore";
import { setCart } from "../../stores/slices/cartSlice";
import type { TCartDetail } from "../../types/cartDetailType";
import fetchCartDetail from "../services/cart.service";

export const useFetchCartDetail = () => useSyncDataStore<TCartDetail>({
    queryKey: ["cart-detail"],
    queryFn: async () => {
         
        const response = await fetchCartDetail()
        return response;
    },
    action: setCart
})