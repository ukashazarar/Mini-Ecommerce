import React, { Suspense, lazy } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Home from './pages/Home'
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const CartPage = lazy(() => import('./pages/Cart'))
const SellerDashboard = lazy(() => import('./pages/SellerDashboard'))
const AddEditProduct = lazy(() => import('./pages/AddEditProduct'))
const Checkout = lazy(() => import('./pages/Checkout'))
import Navbar from './components/Navbar'
import { ToastContainer } from 'react-toastify'
import RoleRoute from './components/RoleRoute'
import ErrorBoundary from './components/ErrorBoundary'

export default function App(){
  const location = useLocation()
  return (
    <div className="app dark-theme">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1, transition:{duration:0.3} }} exit={{ opacity: 0 }}>
          <ErrorBoundary>
            <Suspense fallback={<div style={{padding:40}}>Loading...</div>}>
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home/>} />
                <Route path="/product/:id" element={<ProductDetails/>} />
                <Route path="/login" element={<Login/>} />
                <Route path="/register" element={<Register/>} />
                <Route path="/cart" element={<RoleRoute role={'customer'}><CartPage/></RoleRoute>} />
                <Route path="/checkout" element={<RoleRoute role={'customer'}><Checkout/></RoleRoute>} />
                <Route path="/seller" element={<RoleRoute role={'seller'}><SellerDashboard/></RoleRoute>} />
                <Route path="/seller/product/new" element={<RoleRoute role={'seller'}><AddEditProduct/></RoleRoute>} />
                <Route path="/seller/product/:id" element={<RoleRoute role={'seller'}><AddEditProduct/></RoleRoute>} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </motion.div>
      </AnimatePresence>
      <ToastContainer />
    </div>
  )
}
