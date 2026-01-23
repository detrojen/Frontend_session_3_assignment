import { useEffect } from "react"
import { useFetchCartDetail } from "../api/queries/cart.query"
import { useAppSelector } from "../stores/hooks"
import CartProductCard from "../components/CartProductCard"
import BillInfo from "../components/BillInfo"
import { useOutletContext } from "react-router-dom"

function CartPage() {
     
    const {isFetching} = useOutletContext()
    const cartDetail = useAppSelector((state) => state.cart)
    return <div>
        <div className="flex flex-col sm:flex-row gap-2 w-full my-2 sticky top-0">
            <div className="w-full sm:w-6/10">
                {cartDetail.products.map(product=><CartProductCard {...product} key={product.id}/>)}
                
            </div>
            <div className="flex-1 sticky top-0">
                <BillInfo />
            </div>
        </div> 
    </div>
}

export default CartPage