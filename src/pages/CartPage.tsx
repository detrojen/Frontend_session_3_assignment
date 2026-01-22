import { useEffect } from "react"
import { useFetchCartDetail } from "../api/queries/cart.query"
import { useAppSelector } from "../stores/hooks"
import CartProductCard from "../components/CartProductCard"

function CartPage() {
     
    const { isFetching } = useFetchCartDetail()
    const cartDetail = useAppSelector((state) => state.cart)
    useEffect(()=>{
        console.log("rerender")
    },[isFetching])
    return <div>
        {JSON.stringify(cartDetail)}
        {cartDetail.products.map(product=><CartProductCard {...product} key={product.id}/>)}
    </div>
}

export default CartPage