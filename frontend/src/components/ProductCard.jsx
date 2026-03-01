import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })

function ProductCard({ product, onAdd }){
  const avg = product?.reviews && product.reviews.length ? Math.round((product.reviews.reduce((s,r)=>s+(r.rating||0),0) / product.reviews.length) * 2) / 2 : 5
  const fullStars = Math.floor(avg)
  const half = avg - fullStars >= 0.5
  const empty = 5 - fullStars - (half ? 1 : 0)

  return (
    <motion.div className="card product-card" whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
      <Link to={`/product/${product._id}`} className="card-image">
        <img
          src={product.image || 'https://via.placeholder.com/300x200?text=Product'}
          alt={product.title}
          loading="lazy"
          onError={(e)=>{ e.currentTarget.src = 'https://via.placeholder.com/300x200?text=Image+unavailable' }}
        />
      </Link>
      <div className="card-body">
        <h3 className="title" title={product.title}>{product.title}</h3>
        <p className="desc">{product.description?.slice(0,120) || ''}{product.description && product.description.length>120 ? '...' : ''}</p>
        <div className="meta-row">
          <div className="price">{inr.format(product.price)}</div>
          <div className="rating">
            {Array.from({length: fullStars}).map((_,i)=>(<span key={'f'+i}>★</span>))}
            {half && <span>☆</span>}
            {Array.from({length: empty}).map((_,i)=>(<span key={'e'+i}>☆</span>))}
            <small style={{marginLeft:8,color:'#6b7280',fontSize:12}}>({product.reviews?.length || 0})</small>
          </div>
        </div>
        <div className="card-actions">
          <button className="btn add" onClick={() => onAdd(product._id)} aria-label={`Add ${product.title} to cart`}>Add to cart</button>
          <Link to={`/product/${product._id}`} className="btn outline">View</Link>
        </div>
      </div>
    </motion.div>
  )
}

export default React.memo(ProductCard)
