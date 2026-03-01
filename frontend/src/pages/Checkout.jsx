import React from 'react'

export default function Checkout(){
  return (
    <div className="page container auth-card">
      <h2>Checkout</h2>
      <p>This is a demo checkout page. Integrate a payment gateway in production.</p>
      <form>
        <input placeholder="Full name" />
        <input placeholder="Address" />
        <input placeholder="City" />
        <button className="btn" type="button">Place Order</button>
      </form>
    </div>
  )
}
