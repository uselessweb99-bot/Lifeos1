'use client'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export default function Showcase(){
  const ref = useRef()
  useEffect(()=>{ const ctx = gsap.context(()=>{ const panels = gsap.utils.toArray('.sc-panel'); panels.forEach((p,i)=>{ gsap.fromTo(p,{y:80,opacity:0,scale:0.98},{y:0,opacity:1,scale:1,duration:0.9,ease:'power3.out',scrollTrigger:{trigger:p,start:'top 85%'}}) }) }, ref); return ()=>ctx.revert() },[])
  return (<section id='showcase' ref={ref} className='py-16'><div className='grid md:grid-cols-3 gap-6'><div className='sc-panel card p-8 hover-float'><h4 className='text-xl font-semibold'>Time Engine</h4><p className='muted mt-2'>Auto-schedule your highest-impact work.</p></div><div className='sc-panel card p-8 hover-float'><h4 className='text-xl font-semibold'>BrainMap</h4><p className='muted mt-2'>Visualize priorities and trade-offs.</p></div><div className='sc-panel card p-8 hover-float'><h4 className='text-xl font-semibold'>Goal Compiler</h4><p className='muted mt-2'>Break goals into executable steps.</p></div></div></section>)
}
