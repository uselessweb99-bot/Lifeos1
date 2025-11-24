'use client'
import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Player } from 'lottie-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export default function HeroFlag({ lottieJson }) {
  const ref = useRef(), title = useRef(), player = useRef()
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  useEffect(()=>{ const ctx=gsap.context(()=>{ gsap.fromTo(title.current,{y:36,opacity:0},{y:0,opacity:1,duration:0.9}); gsap.to(player.current,{y:-36,rotation:-1,scrollTrigger:{trigger:ref.current,start:'top top',end:'bottom top',scrub:0.9}}) }, ref); return ()=>ctx.revert() },[])
  async function askAI(){ setLoading(true); try{ const res=await fetch('/api/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt})}); const j=await res.json(); alert('AI: '+j.summary) }catch(e){ alert('AI request failed') } finally{ setLoading(false) } }
  return (<section ref={ref} className='min-h-[76vh] flex items-center cinematic' style={{background:'linear-gradient(180deg, rgba(6,6,10,1) 0%, rgba(10,10,14,0.98) 100%)'}}>
    <div className='container grid md:grid-cols-2 gap-12 items-center'>
      <div>
        <motion.h1 ref={title} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.9}} className='text-6xl md:text-7xl font-extralight leading-tight tracking-wide'>LifeOS — Ultimate</motion.h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.12}} className='mt-6 text-lg muted max-w-xl'>Flagship experience that plans, simulates, and evolves with you. Ask the assistant anything below.</motion.p>
        <div className='mt-8 flex gap-3'>
          <input value={prompt} onChange={(e)=>setPrompt(e.target.value)} placeholder='Explain how to reach this goal...' className='p-3 rounded-md bg-transparent border border-gray-800 w-full max-w-md' />
          <button onClick={askAI} className='px-5 py-3 rounded-md bg-accent text-black font-medium' disabled={loading}>{loading ? 'Thinking...' : 'Ask AI'}</button>
        </div>
      </div>
      <div className='flex justify-center'>
        <div ref={player} className='w-[520px] h-[380px] card p-6'>
          <Player src={lottieJson} loop autoplay />
        </div>
      </div>
    </div>
  </section>)
}
