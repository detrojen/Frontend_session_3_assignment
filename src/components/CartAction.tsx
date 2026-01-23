import { useContext } from "react"
import { ThemeContext } from "../contexts/ThemeContext"
import { LucideTrash2 } from "lucide-react"
import { useAppDispatch, useAppSelector } from "../stores/hooks"
import { addCartProduct, decreaseQuantaty, incQuantaty, removeCartProduct } from "../stores/slices/cartSlice"
import type { TProduct } from "../types/productType"

function CartAction({ id,product }: { id: number,product?:TProduct }) {
    const { theme: { card, btn } } = useContext(ThemeContext)
    const dispatch = useAppDispatch()
    const cartProductOfId = useAppSelector((state) => state.cart.products.find(p => p.id == id))
    if (cartProductOfId) {
        return <div className=" flex  justify-end py-2" style={{ alignItems: "end" }}>
            <div className="flex" >
                <button className={`${btn} text-black h-fit m-0`} onClick={() => dispatch(decreaseQuantaty(id))}>-</button>
                <p className={`h-fit m-0`}>{cartProductOfId?.quantity}</p>
                <button className={`${btn} h-fit m-0`} onClick={() => dispatch(incQuantaty(id))}>+</button>
            </div>
            <button className={`${btn} bg-red-700 hover:bg-red-400 h-fit m-0`} onClick={() => (dispatch(removeCartProduct(id)))}>
                <LucideTrash2 />
            </button>
        </div>
    }
    return <div className=" flex flex-col gap-2">
        <button className={btn} onClick={() => dispatch(addCartProduct({ ...product!, quantity: 1, total: product?.price!, discountedTotal: product?.price! - (product?.price! * product?.discountPercentage! / 100) }))}>Add to Cart</button>
    </div>
}
export default CartAction