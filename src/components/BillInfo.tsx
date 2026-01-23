import { useContext } from "react"
import { ThemeContext } from "../contexts/ThemeContext"
import { useAppSelector } from "../stores/hooks"
import { Link } from "react-router-dom"

function BillInfo(){
    const {theme:{card,btn}} = useContext(ThemeContext)
    const {products,total,totalProducts,totalQuantity,discountedTotal} = useAppSelector((state)=>state.cart)
    return <><div className={`${card.bg} p-2`}>
            <div className=" pe-1">
                <table className="table-auto w-full my-2" >
                    <thead>
                        <tr>
                            <th className="text-wrap border border-grey-300 text-white bg-gray-600">Title</th>
                            <th className="text-wrap border border-grey-300 text-white bg-gray-600">Price</th>
                            <th className="text-wrap border border-grey-300 text-white bg-gray-600">qty</th>
                            <th className="text-wrap border border-grey-300 text-white bg-gray-600">total</th>
                            <th className="text-wrap border border-grey-300 text-white bg-gray-600">discountedTotal</th>
                            <th className="text-wrap border border-grey-300 text-white bg-gray-600">discount percentage</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            products.map(
                                product=>
                                    <tr>
                                        <td className="text-wrap text-center border border-grey-300">{product.title}</td>
                                        <td className="text-wrap border text-end pe-0.5 border-grey-300">{product.price}</td>
                                        <td className="text-wrap border text-end pe-0.5 border-grey-300">{product.quantity}</td>
                                        <td className="text-wrap border text-end pe-0.5 border-grey-300">{product.total}</td>
                                        <td className="text-wrap border text-end pe-0.5 border-grey-300">{product.discountedTotal}</td>
                                        <td className="text-wrap border text-end pe-0.5 border-grey-300">{product.discountPercentage}</td>
                                    </tr>
                            )
                        }
                    </tbody>
                </table>

                <div>
                    <p>Gross total:- {total}</p>
                    <p>total items:- {totalProducts}</p>
                    <p>total quantity:- {totalQuantity}</p>
                    <p>discount:- {total-discountedTotal}</p>
                    <p>payable:- {discountedTotal}</p>
                </div>
                {/* <button className={`${btn}`} onClick={clearCart}>clear all</button> */}
                <Link className={btn} to="/checkout">Chckout</Link>
                
            </div>
                  
        </div>
    </>
}

export default BillInfo