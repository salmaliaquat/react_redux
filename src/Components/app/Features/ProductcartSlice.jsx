import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    items: [],
    totalQuantity: 0,
    totalAmount: 0
}
const ProductcartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addtocart: (state, action) => {
            const p = action.payload
            const existp = state.items.find((itm) => (itm.id === p.id))
            if (existp) {
                existp.quantity += 1
            } else {
                state.items.push({ ...p, quantity: 1 })
            }

            state.totalQuantity += 1
            state.totalAmount += p.price


        },
        increment: (state, action) => {
            const p = action.payload
            const existp = state.items.find((item) => (item.id === p.id))
            if (existp) {
                existp.quantity += 1
                state.totalQuantity += 1;
                state.totalAmount += p.price;
            }


        },
        decrement: (state, action) => {
            const p = action.payload;
            const existp = state.items.find((item) => item.id === p.id);

            if (existp) {
                state.totalQuantity -= 1;
                state.totalAmount -= p.price;

                if (existp.quantity > 1) {
                    existp.quantity -= 1;
                } else {
                    state.items = state.items.filter((item) => item.id !== p.id);
                }
            }
        },

        clearcart: (state) => {
            state.items = []
            state.totalQuantity = 0;
            state.totalAmount = 0;
        }
    }
})

export const {addtocart,increment,decrement,clearcart} = ProductcartSlice.actions
export default ProductcartSlice.reducer