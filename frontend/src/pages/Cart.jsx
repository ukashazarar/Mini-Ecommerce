import React, { useContext, useCallback } from 'react'
import { CartContext } from '../context/CartContext'
import { Link, useNavigate } from 'react-router-dom'

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })

export default function CartPage(){
  const { cart, update, remove, removeByItemId, total } = useContext(CartContext)
  const navigate = useNavigate()

  const increment = useCallback((productId, qty) => { if (!productId) return; update(productId, qty + 1) }, [update])
  const decrement = useCallback((productId, qty) => { if (!productId) return; update(productId, Math.max(0, qty - 1)) }, [update])
  const handleRemove = useCallback((productId, itemId) => { if (productId) return remove(productId); return removeByItemId(itemId) }, [remove, removeByItemId])

  return (
    <div className="page container">
      <h2>Your Cart</h2>
      <div className="cart-grid">
        <div className="cart-items">
          {cart.items.length === 0 && <div className="empty">Your cart is empty</div>}
          {cart.items.map((it, idx) => {
            const p = it.product || null
            const productId = it.productId || (p && p._id) || null
            return (
              <div className="cart-item" key={it._id || productId || idx}>
                <img src={(p && p.image) || 'https://via.placeholder.com/120'} alt={(p && p.title) || 'Product removed'} />
                <div className="cart-item-meta">
                  <h4>{p ? p.title : 'Product removed'}</h4>
                  <p className="muted">{inr.format((p && p.price) || 0)}</p>
                  <div className="qty">
                    <button className="qty-btn" onClick={()=>decrement(productId, it.quantity)} disabled={!productId}>-</button>
                    <span className="qty-num">{it.quantity}</span>
                    <button className="qty-btn" onClick={()=>increment(productId, it.quantity)} disabled={!productId}>+</button>
                  </div>
                  <p className="subtotal">Subtotal: {inr.format(((p && p.price) || 0) * it.quantity)}</p>
                  <button onClick={()=>handleRemove(productId, it._id)} className="btn small">Remove</button>
                </div>
              </div>
            )
          })}
        </div>
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <p>Total: <strong>{inr.format(total)}</strong></p>
          <button className="btn" onClick={()=>navigate('/checkout')}>Checkout</button>
          <Link to="/">Continue Shopping</Link>
        </div>
      </div>
    </div>
  )
}
