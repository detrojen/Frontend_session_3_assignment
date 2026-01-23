import { useContext } from "react";

import { LucideTrash2 } from "lucide-react";
import { ThemeContext } from "../contexts/ThemeContext";
import type { TCartProduct } from "../types/cartDetailType";
import { useAppDispatch } from "../stores/hooks";
import { decreaseQuantaty, incQuantaty, removeCartProduct } from "../stores/slices/cartSlice";

function CartProductCard({id,title,thumbnail,price,quantity}:TCartProduct){
    const {theme:{card, btn}} = useContext(ThemeContext)
    const dispatch = useAppDispatch()
    
    return <>
        <div className={`${card.bg} flex flex-col sm:flex-row my-2 justify-between border align-bottom rounded-2xl overflow-hidden`}>
            <div className={`flex`}>
                <img className="w-3/10" src={thumbnail} />
                <div>
                    <p className={`${card.text}`}>{title}</p>
                    <p className={`${card.text}`}>price:- ${price}</p>
                </div>
            </div>
            <div className=" flex  justify-end py-2" style={{alignItems: "end"}}>
                <div className="flex" >
                    <button className={`${btn} text-black h-fit m-0`} onClick={()=>dispatch(decreaseQuantaty(id))}>-</button>
                    <p className={`h-fit m-0`}>{quantity}</p>
                    <button className={`${btn} h-fit m-0`} onClick={()=>dispatch(incQuantaty(id))}>+</button>
                </div>
                <button className={`${btn} bg-red-700 hover:bg-red-400 h-fit m-0`} onClick={()=>(dispatch(removeCartProduct(id)))}>
                    <LucideTrash2 />
                </button>
            </div>
        </div>
    </>
}

export default CartProductCard