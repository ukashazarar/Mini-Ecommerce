import React, { useEffect, useState, useMemo, useCallback } from 'react'
import api from '../services/api'
import ProductCard from '../components/ProductCard'
import LoadingSpinner from '../components/LoadingSpinner'
import useDebounce from '../hooks/useDebounce'
import { motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import SkeletonCard from '../components/SkeletonCard'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

export default function Home(){
  const [products, setProducts] = useState([])
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(false)
  const [category, setCategory] = useState('')
  const debouncedQ = useDebounce(q, 400)
  const [meta, setMeta] = useState({})
  const [categories, setCategories] = useState([])
  const [searchParams, setSearchParams] = useSearchParams()

  const load = useCallback(async (page = 1) => {
    setLoading(true)
    const params = { q: debouncedQ, category, page, limit: 12 }
    const { data } = await api.get('/products', { params })
    // backend returns { items, meta }
    setProducts(data.items || [])
    setMeta(data.meta || {})
    setLoading(false)
  }, [debouncedQ, category])

  useEffect(() => { load(1) }, [load])

  // derive categories from results (simple approach)
  useEffect(() => {
    const cats = Array.from(new Set(products.map(p => p.category).filter(Boolean)))
    setCategories(cats)
  }, [products])

  // sync q with URL param
  useEffect(() => {
    const qparam = searchParams.get('q') || ''
    setQ(qparam)
  }, [searchParams])

  const { add } = useContext(CartContext)
  const handleAddToCart = useCallback((productId) => { add(productId, 1) }, [add])

  return (
    <div className="page container">
      <div className="search">
        <input placeholder="Search products..." value={q} onChange={e=>setQ(e.target.value)} />
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
        <button onClick={()=>{ setSearchParams({ q, category }) }} className="btn small">Search</button>
      </div>
      {loading ? (
        <div className="grid">
          {Array.from({length:8}).map((_,i)=><SkeletonCard key={i} />)}
        </div>
      ) : (
        <>
          {products.length === 0 ? (
            <div className="empty">No products found</div>
          ) : (
            <motion.div className="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
              {products.map(p => <ProductCard key={p._id} product={p} onAdd={handleAddToCart} />)}
            </motion.div>
          )}
        </>
      )}
      {/* pagination stub */}
      {meta && meta.pages > 1 && (
        <div className="pagination">
          {Array.from({length: meta.pages}).map((_,i)=> (
            <button key={i} onClick={()=>load(i+1)} className={`btn small ${meta.page === i+1 ? 'active' : ''}`}>{i+1}</button>
          ))}
        </div>
      )}
    </div>
  )
}

// Avoid recreating the add handler on every render
function useAddToCart(setCart){
  // Using closure and context would be better; keep simple: call API directly
  const handler = useCallback(async (productId) => {
    try { await api.post('/cart', { productId, quantity: 1 }) } catch (err) { /* ignore here */ }
  }, [])
  return handler
}
