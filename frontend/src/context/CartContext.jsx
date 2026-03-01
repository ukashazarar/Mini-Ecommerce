import React, { createContext, useState, useEffect, useContext } from 'react'
import api from '../services/api'
import { AuthContext } from './AuthContext'

export const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] })
  const { user } = useContext(AuthContext)

  const load = async () => {
    try {
      const { data } = await api.get('/cart')
      setCart(data)
    } catch (err) {
      setCart({ items: [] })
    }
  }

  useEffect(() => { if (user) load(); else setCart({ items: [] }) }, [user])

  const add = async (productId, quantity=1) => {
    const { data } = await api.post('/cart', { productId, quantity })
    setCart(data)
  }
  const update = async (productId, quantity) => {
    const { data } = await api.put('/cart', { productId, quantity })
    setCart(data)
  }
  const remove = async (productId) => {
    const { data } = await api.delete(`/cart/${productId}`)
    setCart(data)
  }

  const removeByItemId = async (itemId) => {
    const { data } = await api.delete(`/cart/item/${itemId}`)
    setCart(data)
  }

  const total = cart.items.reduce((s, it) => s + (it.product?.price || 0) * it.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, add, update, remove, removeByItemId, load, total }}>
      {children}
    </CartContext.Provider>
  )
}
