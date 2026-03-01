import React, { useEffect, useState, useContext } from 'react'
import api from '../services/api'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function SellerDashboard(){
  const { user } = useContext(AuthContext)
  const [products, setProducts] = useState([])

  const load = async () => {
    const { data } = await api.get('/products')
    if (!user) return
    const items = data.items || []
    setProducts(items.filter(p => (p.seller && (p.seller._id === user.id || p.seller._id === user.id))))
  }

  useEffect(()=>{ load() }, [user])

  return (
    <div className="page container">
      <div className="seller-header">
        <h2>Seller Dashboard</h2>
        <Link to="/seller/product/new" className="btn">Add Product</Link>
      </div>
      <div className="grid">
        {products.map(p => (
          <div className="card" key={p._id}>
            <img src={p.image || 'https://via.placeholder.com/300x200'} alt=""/>
            <div className="card-body">
              <h3>{p.title}</h3>
              <p>${p.price.toFixed(2)}</p>
              <Link to={`/seller/product/${p._id}`} className="btn">Edit</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
