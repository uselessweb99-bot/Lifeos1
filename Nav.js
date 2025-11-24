'use client'
import Link from 'next/link'
export default function Nav(){ return (
  <nav className='py-4 border-b border-gray-900'>
    <div className='container flex items-center justify-between'>
      <Link href='/' className='text-lg font-medium'>LifeOS Ultimate</Link>
      <div className='flex items-center gap-3'>
        <Link href='/dashboard' className='px-4 py-2 rounded-md bg-accent text-black'>Dashboard</Link>
        <Link href='/auth' className='px-4 py-2 rounded-md border border-gray-800 text-muted'>Sign In</Link>
      </div>
    </div>
  </nav>
) }
