/**
 * POST /api/saveGoal
 * body: { user_id, title, notes }
 * Requires SUPABASE_SERVICE_KEY in env for server-side write (recommended)
 */
import { createClient } from '@supabase/supabase-js'
export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).end()
  const { user_id, title, notes } = req.body || {}
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const anon = process.env.SUPABASE_SERVICE_KEY || '' // service role key recommended for server
  if(!url || !anon) return res.status(500).json({ error: 'Supabase not configured' })
  const sb = createClient(url, anon)
  try{
    const { data, error } = await sb.from('goals').insert([{ user_id, title, notes }])
    if(error) throw error
    return res.status(200).json({ data })
  }catch(e){
    return res.status(500).json({ error: e.message })
  }
}
