import { Link, useParams } from "react-router-dom"
import { useFetchProductByID } from "../api/queries/product.query"
import type { TProduct } from "../types/productType"

function ProductByIDPage({children}){
    debugger
    const {productID} = useParams()
    const {data, isFetching} = useFetchProductByID(productID!)
    const product:TProduct = data ? data?.data : null
    if(isFetching){
        return <h1>Loading...</h1>
    }
    if (product){
        return <div>
            <div>
                <img src={product.thumbnail} />
                <div>
                    <h1>{product.title}</h1>
                    <p>{product.description}</p>
                    <p>{product.price}</p>
                </div>
                {/* <Link to={``}/> */}
                <div>
                    {product.returnPolicy}
                </div>
            </div>
        </div>
    }
}
export default ProductByIDPage