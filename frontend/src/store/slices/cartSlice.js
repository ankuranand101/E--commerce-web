import { createSlice } from '@reduxjs/toolkit'

const cartFromStorage = JSON.parse(localStorage.getItem('cw_cart') || '[]')

const slice = createSlice({
  name: 'cart',
  initialState: { items: cartFromStorage },
  reducers: {
    addToCart(state, action) {
      const item = action.payload
      const existing = state.items.find((i) => i.product === item.product)
      if (existing) existing.qty += item.qty
      else state.items.push(item)
      localStorage.setItem('cw_cart', JSON.stringify(state.items))
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((i) => i.product !== action.payload)
      localStorage.setItem('cw_cart', JSON.stringify(state.items))
    },
    updateQty(state, action) {
      const { product, qty } = action.payload
      const item = state.items.find((i) => i.product === product)
      if (item) item.qty = qty
      localStorage.setItem('cw_cart', JSON.stringify(state.items))
    },
    clearCart(state) {
      state.items = []
      localStorage.setItem('cw_cart', JSON.stringify(state.items))
    }
  }
})

export const { addToCart, removeFromCart, updateQty, clearCart } = slice.actions
export default slice.reducer


