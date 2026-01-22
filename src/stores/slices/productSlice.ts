import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { TProduct } from "../../types/productType"

export type TProductSlice ={
    products: TProduct[],
    total:number,skip:number,limit:number
}
const initialState: TProductSlice = {
    products:[],
    total:0,
    skip:0,
    limit:0
}

const productSlice = createSlice({
    name:"products",
    initialState,
    reducers:{
        setProducts: (_, action: PayloadAction<TProductSlice>) => {
             
            return action.payload
        }
    }
})
const productsReducer = productSlice.reducer
export default productsReducer
export const { setProducts } = productSlice.actions;
export const selectProducts = (state:TProductSlice)=>state.products
export const selectAdditionInfo = (state:TProductSlice)=>({total:state.total,skip:state.skip, limit: state.limit})
