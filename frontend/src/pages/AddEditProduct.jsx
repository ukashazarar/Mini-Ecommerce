import React, { useState, useEffect, useCallback } from 'react'
import api from '../services/api'
import { useParams, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Input from '../components/ui/Input'

export default function AddEditProduct(){
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState({ title:'', description:'', price:'', image:'', category:'' })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(()=>{
    if (id) api.get(`/products/${id}`).then(r=>setForm(r.data)).catch(()=>{})
  },[id])

  const submit = async (e) => {
    e.preventDefault()
    try{
      setLoading(true)
      setErrors({})
      // basic front validation
      const localErrors = {}
      if (!form.title) localErrors.title = 'Title is required'
      if (!form.price || Number(form.price) <= 0) localErrors.price = 'Valid price is required'
      if (!form.description) localErrors.description = 'Description is required'
      if (Object.keys(localErrors).length) { setErrors(localErrors); return }

      const payload = { ...form, price: Number(form.price) }
      if (id) await api.put(`/products/${id}`, payload)
      else await api.post('/products', payload)
      toast.success('Saved')
      navigate('/seller')
    }catch(err){ toast.error(err?.response?.data?.message || 'Error') }
    finally{ setLoading(false) }
  }

  return (
    <div className="page container auth-card">
      <h2>{id? 'Edit' : 'Add'} Product</h2>
      <form onSubmit={submit} className="card-form">
        <Input label="Title" name="title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} error={errors.title} required />

        <Input label="Image URL" name="image" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} />

        <Input label="Category" name="category" value={form.category || ''} onChange={e=>setForm({...form,category:e.target.value})} />

        <Input label="Price" name="price" prefix="₹" type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} error={errors.price} required />

        <div className="field">
          <label className="floating">Description</label>
          <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder=" " />
          {errors.description && <div className="error">{errors.description}</div>}
        </div>

        <button className="btn btn-primary full" type="submit" disabled={loading}>{loading? 'Saving...' : 'Save'}</button>
      </form>
    </div>
  )
}
