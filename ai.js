/**
 * POST /api/ai
 * body: { prompt: string }
 *
 * Uses OpenAI if OPENAI_API_KEY is set, otherwise returns a mock.
 */
import axios from 'axios'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { prompt } = req.body || {}
  const key = process.env.OPENAI_API_KEY || ''
  if (!key) {
    // mock response
    return res.status(200).json({ summary: `Mock plan for: ${prompt || 'no prompt'}`, steps: [{title:'Step 1'},{title:'Step 2'}] })
  }
  try {
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: `Create a concise plan for: ${prompt}` }],
      max_tokens: 600,
      temperature: 0.2
    }, {
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }
    })
    const text = response.data.choices?.[0]?.message?.content || ''
    return res.status(200).json({ summary: text, raw: response.data })
  } catch (err) {
    console.error(err?.response?.data || err.message)
    return res.status(500).json({ error: 'OpenAI request failed', details: err?.toString() })
  }
}
