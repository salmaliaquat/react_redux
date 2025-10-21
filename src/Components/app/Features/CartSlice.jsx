import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'

const CartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addProduct: (state, action) => {
      const id = action.payload.id

      const existingProduct = state.find(item => item.id === id)

      if (!existingProduct) {
        state.push(action.payload)
      } else {
        existingProduct.qty += 1
      }
    },
    incrementQty: (state, action) => {
      const id = action.payload.id
      const item = state.find(item => {
        return item.id === id
      })
      if (item.qty < item.quantity) {
        item.qty += 1
      } else {
        toast('No more products added', {
          type: 'warning'
        })
      }
    },
    decrementQty: (state, action) => {
      console.log('hello there')

      const id = action.payload.id

      const item = state.find(item => {
        return item.id === id
      })
     
      if (item) {
        if (item.qty > 1) {
          item.qty -= 1
        } else {
          return state.filter(product => product.id !== id)
        }
      }
    },

    removeItem:(state,action)=>{

        const id=action.payload.id;

       const removedItem= state.filter((item)=>{
          return   item.id !== id
        })

        return removedItem;

    }
  }
})

export const { addProduct, incrementQty, decrementQty,removeItem } = CartSlice.actions

export default CartSlice.reducer
