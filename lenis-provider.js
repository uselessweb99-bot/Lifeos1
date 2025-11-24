'use client'
import { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
export function LenisProvider({ children }) {
  useEffect(()=>{ const lenis = new Lenis({ duration:1.05, easing:(t)=>Math.min(1,1.001-Math.pow(2,-10*t)), smooth:true }); let rafId=null; function raf(t){ lenis.raf(t); rafId=requestAnimationFrame(raf) } rafId=requestAnimationFrame(raf); return ()=>{ if(rafId) cancelAnimationFrame(rafId); lenis.destroy() } },[])
  return <>{children}</>
}
