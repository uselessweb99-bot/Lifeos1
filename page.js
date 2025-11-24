'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
export default function AuthPage(){
  const [email,setEmail]=useState(''); const [msg,setMsg]=useState('')
  async function sendLink(){ const { error } = await supabase.auth.signInWithOtp({ email }); if(error) setMsg(error.message); else setMsg('Check your email for magic link (if supabase configured).') }
  return (<div className='min-h-screen flex items-center justify-center'><div className='card p-8 w-full max-w-md'><h3 className='text-xl font-semibold mb-2'>Sign in</h3><input value={email} onChange={(e)=>setEmail(e.target.value)} className='w-full p-3 border border-gray-800 rounded-md mb-3' placeholder='you@domain.com' /><button onClick={sendLink} className='w-full py-3 rounded-md bg-accent text-black'>Send Link</button><p className='mt-3 muted'>{msg}</p></div></div>) }
