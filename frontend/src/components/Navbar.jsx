import React, { useContext, useState, useCallback, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { CartContext } from '../context/CartContext'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiShoppingCart, FiMenu } from 'react-icons/fi'

export default function Navbar(){
  const { user, logout } = useContext(AuthContext)
  const { cart } = useContext(CartContext)
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  // keep the input synced with URL params so the input doesn't lose value
  useEffect(() => {
    const paramQ = searchParams.get('q') || ''
    setQ(paramQ)
  }, [searchParams])

  const submitSearch = useCallback((e) => {
    e?.preventDefault()
    const params = {}
    if (q) params.q = q
    setSearchParams(params)
    // do not navigate; Home will pick up search params without remounting the entire app
  }, [q, setSearchParams])

  const toggleMenu = useCallback(()=> setOpen(o=>!o), [])

  return (
    <motion.nav className="navbar" initial={{ y:-50, opacity:0 }} animate={{ y:0, opacity:1 }} transition={{ duration:0.45 }}>
      <div className="nav-left">
        <Link to="/" className="brand">RBAC E-Com</Link>
      </div>

      <form className="nav-search" onSubmit={submitSearch}>
        <input placeholder="Search products, brands and more" value={q} onChange={e=>setQ(e.target.value)} />
        <button className="btn" type="submit">Search</button>
      </form>

      <div className="nav-right">
        <Link to="/">Home</Link>
        {user?.role === 'seller' && <Link to="/seller">Seller</Link>}
        {user?.role === 'customer' && <Link to="/cart" className="cart-icon"><FiShoppingCart/> <span className="badge">{cart?.items?.length || 0}</span></Link>}
        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/register" className="btn">Register</Link>}
        {user && (
          <>
            <span className="username">{user.name}</span>
            <button onClick={() => { logout(); navigate('/'); }} className="btn">Logout</button>
          </>
        )}
        <button className="hamburger" aria-label="menu" onClick={toggleMenu}><FiMenu/></button>
      </div>

      {/* mobile slide-down menu */}
      <div className={`mobile-menu ${open ? 'open' : ''}`} role="navigation" aria-hidden={!open}>
        <Link to="/" onClick={()=>setOpen(false)}>Home</Link>
        {user?.role === 'seller' && <Link to="/seller" onClick={()=>setOpen(false)}>Seller Dashboard</Link>}
        {user?.role === 'customer' && <Link to="/cart" onClick={()=>setOpen(false)} className="cart-mobile">Cart <span className="badge">{cart?.items?.length || 0}</span></Link>}
        {!user && <Link to="/login" onClick={()=>setOpen(false)}>Login</Link>}
        {!user && <Link to="/register" onClick={()=>setOpen(false)}>Register</Link>}
        {user && <button className="btn" onClick={()=>{ logout(); setOpen(false); navigate('/'); }}>Logout</button>}
      </div>
    </motion.nav>
  )
}
