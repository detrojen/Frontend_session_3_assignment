import api from "../../api"

export const fetchProductCategories =  () => {
    return api.get("products/category-list")
}