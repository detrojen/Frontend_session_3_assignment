import api from "../../api"
import { type TCartDetail } from "../../types/cartDetailType"

const fetchCartDetail = () => {
    return api.get<TCartDetail>("carts/1")
}
export default fetchCartDetail