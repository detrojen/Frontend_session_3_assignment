import type { TProduct } from "../types/productType"
import { useContext } from "react"
import { ThemeContext } from "../contexts/ThemeContext"
import { useAppDispatch, useAppSelector } from "../stores/hooks"
import { addCartProduct } from "../stores/slices/cartSlice"
import CartAction from "./CartAction"
import { Link } from "react-router-dom"

function ProductCard({ product }: { product: TProduct }) {

    const { theme } = useContext(ThemeContext)
    // const cartProducts = useAppSelector(state=>state.cart.products)
    // const dispatch = useAppDispatch()

    return <>
        <div className={`${theme.card.bg} border-1 overflow-hidden flex flex-col gap-5 p-2 justify-between`}>
            <div>
                <img src={product.thumbnail} className=""></img>
                <h3 className={`text-xl mb-1 ${theme.card.text}`}>{product.title}</h3>
                <p className={theme.card.text}>{product.description}</p>
                <p className={theme.card.text}>${product.price}</p>
                <Link to={`/shop/products/${product.id}`}>more details...</Link>
            </div>
            {/* <div className=" flex flex-col gap-2">
                <button disabled={cartProducts.some(p=>p.id===product.id)} className={theme.btn} onClick={()=>dispatch(addCartProduct({...product,quantity:1,total:product.price,discountedTotal: product.price - (product.price*product.discountPercentage/100)}))}>Add to Cart</button>
            </div> */}
            <CartAction id={product.id} product={product}/>


        </div>
    </>

}

export default ProductCard