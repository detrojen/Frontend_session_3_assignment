import {  createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TCartDetail, TCartProduct } from "../../types/cartDetailType";
const initialState: TCartDetail = {
    id: 0,
    products: [
        {
            id: 0,
            title: "",
            price: 0,
            quantity: 0,
            total: 0,
            discountPercentage: 0,
            discountedTotal: 0,
            thumbnail: ""
        },
    ],
    total: 0,
    discountedTotal: 0,
    userId: 0,
    totalProducts: 0,
    totalQuantity: 0
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        setCart: (_, action: PayloadAction<TCartDetail>) => {
            debugger
            return action.payload
        },
        addCartProduct: (state, action: PayloadAction<TCartProduct>) => {

            return {
                ...state,
                products: state.products.concat([action.payload]),
                totalProducts: state.totalProducts + 1,
                totalQuantity: state.totalQuantity + 1,
                total: state.total + (action.payload.total),
                discountedTotal: state.discountedTotal + state.discountedTotal
            }
        },
        incQuantaty: (state, action: PayloadAction<number>) => {
            debugger
            const product = state.products.find(item => item.id === action.payload)
            console.log(product)
            if (!product) throw Error("product not found")
            console.table({
                ...state,
                products: state.products.map(product=>({
                    ...product,
                    quantity: product.quantity+1,
                    total:product.total + product.price,
                    discountedTotal: (product.total + product.price) * (product.discountPercentage/100)
                })),
                totalQuantity: state.totalQuantity + 1,
                total: state.total + product.price,
                discountedTotal: state.discountedTotal + (product.total + product.price) * (product.discountPercentage/100)
            }.products)
            return {
                ...state,
                products: state.products.map(product=>({
                    ...product,
                    quantity: product.quantity+1,
                    total:product.total + product.price,
                    discountedTotal: (product.total + product.price) * (product.discountPercentage/100)
                })),
                totalQuantity: state.totalQuantity + 1,
                total: state.total + product.price,
                discountedTotal: state.discountedTotal + (product.total + product.price) * (product.discountPercentage/100)
            }
        },
        decreaseQuantaty: (state, action: PayloadAction<number>) => {
            const product = state.products.find(product => product.id === action.payload)
            if (!product) throw Error("product not found")
            return {
                ...state,
                products: (product.quantity == 1)? 
                state.products.filter(item => item.id != product.id)
                :
                state.products.map(product=>({
                    ...product,
                    quantity: product.quantity+1,
                    total:product.total - product.price,
                    discountedTotal: (product.total - product.price) * (product.discountPercentage/100)
                })) ,
                totalQuantity: state.totalQuantity - 1,
                totalProducts:  (product.quantity == 1)? state.totalProducts-1:state.totalProducts,
                total: state.total - product.price,
                discountedTotal: state.discountedTotal - (product.total - product.price) * (product.discountPercentage/100)
            }
            
        },
        removeCartProduct: (state, action: PayloadAction<number>) => {
            const product = state.products.find(product => product.id === action.payload)
            if (!product) throw Error("product not found")
            return {
                ...state,
                products: state.products.filter(item => item.id != product.id),
                totalQuantity: state.totalQuantity - product.quantity,
                totalProducts: state.totalProducts-1,
                total: state.total - product.total,
                discountedTotal: state.discountedTotal - product.discountedTotal
            }
            
        },

    }
})

const cartReducer = cartSlice.reducer
export default cartReducer
// export const cartProductsSelector = (state)=>state.products
// export const cartAdditonalBillInfoSelector = (state:TCartDetail)=>state.additonalBillInfo
// export const cartProductByIdQtySelector = (state:TCartDetail,id:number)=>state.products.find(product=>product.id===id)?.addedQnty
export const { setCart, addCartProduct, incQuantaty, removeCartProduct, decreaseQuantaty } = cartSlice.actions
// export const {setCartData,addProduct,incQuantaty,removeProduct,decreaseQuantaty} = cartSlice.actions