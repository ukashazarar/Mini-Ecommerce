import React, { useState, useContext, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { toast } from 'react-toastify'
import { FiEye, FiEyeOff } from 'react-icons/fi'
import Input from '../components/ui/Input'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [show, setShow] = useState(false)
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const toggleShow = useCallback(() => setShow(s => !s), [])

  const submit = useCallback(async (e) => {
    e.preventDefault()
    try{
      setLoading(true)
      await login({ email, password })
      toast.success('Logged in')
      navigate('/')
    }catch(err){ toast.error(err?.response?.data?.message || 'Login failed') }
    finally{ setLoading(false) }
  }, [email, password, login, navigate])

  return (
    <div className="page container auth-card">
      <h2>Login</h2>
      <form onSubmit={submit} className="form card-form">
        <Input label="Email" name="email" value={email} onChange={e=>setEmail(e.target.value)} required />

        <div className="password-field">
          <div style={{position:'relative'}}>
            <Input label="Password" name="password" type={show ? 'text' : 'password'} value={password} onChange={e=>setPassword(e.target.value)} required />
            <button type="button" className="eye" onClick={toggleShow} aria-label="Toggle password">{show? <FiEyeOff/> : <FiEye/>}</button>
          </div>
        </div>

        <button className="btn btn-primary full" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Login'}</button>
      </form>
    </div>
  )
}
