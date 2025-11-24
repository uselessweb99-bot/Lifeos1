'use client'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export default function TimelineFlag({ items=[] }){
  const wrap = useRef()
  useEffect(()=>{ const ctx = gsap.context(()=>{ const cards = gsap.utils.toArray('.timeline-card'); cards.forEach((c,i)=> gsap.fromTo(c,{y:48,autoAlpha:0},{y:0,autoAlpha:1,duration:0.8,ease:'power3.out',scrollTrigger:{trigger:c,start:'top 85%'}})); const line = wrap.current.querySelector('.progress-line'); gsap.fromTo(line,{scaleY:0},{scaleY:1,scrollTrigger:{trigger:wrap.current,start:'top center',end:'bottom center',scrub:true}}) }, wrap); return ()=>ctx.revert() },[])
  return (<div ref={wrap} className='relative card p-8 overflow-visible'><div className='absolute left-1/2 transform -translate-x-1/2 top-8 w-1 h-[calc(100%-64px)] bg-gradient-to-b from-accent to-gold opacity-30 progress-line'></div><div className='space-y-12'>{items.map((it,idx)=>(<div key={idx} className='timeline-card flex items-start gap-6'><div className='w-14 h-14 rounded-full bg-gradient-to-br from-accent to-gold flex items-center justify-center text-black font-bold'>{idx+1}</div><div><h4 className='font-semibold text-lg'>{it.title}</h4><p className='muted mt-2'>{it.desc}</p></div></div>))}</div></div>)
}
