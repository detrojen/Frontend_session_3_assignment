import { useQuery } from "@tanstack/react-query";
import { fetchProductCategories } from "../services/category.service";

export const useFetchProductCategories = () => useQuery({
    queryKey: ["product-categories"],
    queryFn: () => {
        return fetchProductCategories()
    }
})