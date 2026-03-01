import React, { useEffect, useState, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import { CartContext } from '../context/CartContext'
import { toast } from 'react-toastify'
import { AuthContext } from '../context/AuthContext'

export default function ProductDetails(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { add } = useContext(CartContext)
  const navigate = useNavigate()

  // Reviews - hooks must be declared unconditionally to avoid hook order mismatch
  const { user } = useContext(AuthContext)
  const [reviewText, setReviewText] = useState('')
  const [rating, setRating] = useState(5)

  useEffect(()=>{
    let mounted = true
    api.get(`/products/${id}`).then(r=>{ if (mounted) { setProduct(r.data); setLoading(false) } }).catch((err)=>{ console.error('Failed loading product', err); if (mounted) setLoading(false) })
    return ()=> mounted = false
  },[id])

  if (loading) return <LoadingSpinner/>
  if (!product) return <div className="page container">Product not found</div>

  const handleAdd = async () => {
    try {
      await add(product._id, 1)
      toast.success('Added to cart')
      navigate('/cart')
    } catch (err) { toast.error('Failed to add') }
  }

  const submitReview = async () => {
    if (!user) { toast.error('Login as customer to review'); return }
    try{
      await api.post(`/products/${product._id}/reviews`, { rating, comment: reviewText })
      toast.success('Thanks for your review')
      // refresh product
      const { data } = await api.get(`/products/${product._id}`)
      setProduct(data)
      setReviewText('')
    }catch(err){ toast.error('Review failed') }
  }

  return (
    <div className="page container detail-card">
      <img
        src={product.image || 'https://via.placeholder.com/600x400'}
        alt={product.title || 'Product image'}
        loading="lazy"
        onError={(e)=>{ e.currentTarget.src = 'https://via.placeholder.com/600x400?text=Image+unavailable' }}
      />
      <div className="info">
        <h2>{product.title}</h2>
        <p className="price">{new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(product.price)}</p>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div className="rating" aria-hidden>
            {(() => {
              const avg = product?.reviews && product.reviews.length ? (product.reviews.reduce((s,r)=>s+(r.rating||0),0) / product.reviews.length) : 5
              const full = Math.floor(avg)
              const half = avg - full >= 0.5
              const empty = 5 - full - (half ? 1 : 0)
              return (
                <>
                  {Array.from({length: full}).map((_,i)=>(<span key={'f'+i}>★</span>))}
                  {half && <span>☆</span>}
                  {Array.from({length: empty}).map((_,i)=>(<span key={'e'+i}>☆</span>))}
                </>
              )
            })()}
          </div>
          <small style={{color:'#6b7280'}}>{(product.reviews?.length || 0)} review(s)</small>
        </div>
        <p>{product.description}</p>
        <button className="btn" onClick={handleAdd}>Add to cart</button>

        <section className="reviews">
          <h3>Reviews</h3>
          {product.reviews && product.reviews.length === 0 && <div className="empty">No reviews yet</div>}
          {product.reviews && product.reviews.map(r => (
            <div key={r._id || r.createdAt} className="review">
              <div className="review-head"><strong>{r.name || 'Customer'}</strong> <span className="muted"> • {new Date(r.createdAt).toLocaleDateString()}</span></div>
              <div className="rating">{'★'.repeat(r.rating || 0)}{'☆'.repeat(5 - (r.rating||0))}</div>
              <p>{r.comment}</p>
            </div>
          ))}

          <div className="add-review">
            <h4>Leave a review</h4>
            <div className="star-input">
              {[1,2,3,4,5].map(s=> (
                <button key={s} type="button" className={`star ${rating>=s ? 'active': ''}`} onClick={()=>setRating(s)}>{s <= rating ? '★' : '☆'}</button>
              ))}
            </div>
            <textarea value={reviewText} onChange={e=>setReviewText(e.target.value)} placeholder="Write your review" />
            <button className="btn" onClick={submitReview}>Submit review</button>
          </div>
        </section>
      </div>
    </div>
  )
}
