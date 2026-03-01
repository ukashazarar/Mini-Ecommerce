import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { toast } from 'react-toastify'
import Input from '../components/ui/Input'

export default function Register(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [role,setRole]=useState('customer')
  const { register } = useContext(AuthContext)
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    try{
      setLoading(true)
      await register({ name, email, password, role })
      toast.success('Registered')
      navigate('/')
    }catch(err){ toast.error(err?.response?.data?.message || 'Register failed') }
    finally{ setLoading(false) }
  }

  return (
    <div className="page container auth-card">
      <h2>Register</h2>
      <form onSubmit={submit} className="form card-form">
        <Input label="Full name" name="name" value={name} onChange={e=>setName(e.target.value)} required />
        <Input label="Email" name="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <Input label="Password" name="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />

        <div className="ui-field">
          <label className="select-label">Account type</label>
          <select value={role} onChange={e=>setRole(e.target.value)} className="ui-select">
            <option value="customer">Customer</option>
            <option value="seller">Seller</option>
          </select>
        </div>

        <button className="btn btn-primary full" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Register'}</button>
      </form>
    </div>
  )
}
