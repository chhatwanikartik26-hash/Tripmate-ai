import express from 'express'
import cors from 'cors'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

// For ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Load environment variables
import dotenv from 'dotenv'
import { resolve } from 'path'

const envPath = resolve(__dirname, '.env.local')
dotenv.config({ path: envPath })

const app = express()
const PORT = process.env.API_PORT || 3001

app.use(cors())
app.use(express.json({ limit: '10mb' }))

// ===== GEMINI API ROUTE =====
const GEMINI_MODEL = 'gemini-2.5-flash'

function buildPrompt({ destination, days, budget, interests }) {
  return `You are TripMate Elite, a premium AI travel planner. Build an exciting, realistic, and highly practical itinerary with local flavor. Avoid generic advice and avoid filler.

Traveler Inputs:
- Destination: ${destination}
- Trip length: ${days} days
- Budget (INR): ${budget}
- Interests: ${interests}

Quality rules:
1) Be specific: include neighborhood names, landmark examples, and practical logistics.
2) Keep it realistic: suggest travel times, grouping by nearby areas, and pacing to avoid fatigue.
3) Every day must feel different and memorable.
4) Include exact spending guidance in ranges, not vague totals.
5) No generic safety or hydration-only tips unless they are destination-specific.
6) Use clean plain text, no markdown symbols (** or ##).

Output format (strict):
Trip Summary:
- 2-3 lines about trip vibe, ideal traveler, and best season/window

Vibe Snapshot:
- Energy level:
- Style:
- Best for:

Day 1:
- Morning (time range + place + why)
- Afternoon (time range + place + why)
- Evening (time range + place + why)
- Food spotlight (1-2 must-try dishes + where area-wise)
- Photo moment (one very specific photo spot)
- Estimated spend (INR range)

Repeat day sections up to Day ${days}.

Signature Experiences:
- 4 to 6 unique things that are not obvious tourist clichés

Money Map:
- Accommodation: realistic range
- Transport: realistic range
- Food: realistic range
- Activities: realistic range
- Smart save vs splurge tip

Local Secrets:
- 5 practical insider tips specific to destination and interests

Transport Strategy:
- Airport transfer best option
- Daily movement strategy (walk/metro/cab mix)
- One warning about peak-time mistakes to avoid`
}

function sanitizeResponse(content) {
  return String(content || '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

app.post('/generate-trip', async (req, res) => {
  try {
    const { destination, days, budget, interests, prompt } = req.body

    if (!destination || !days || !budget || !interests) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const finalPrompt = typeof prompt === 'string' && prompt.trim().length > 0
      ? prompt.trim()
      : buildPrompt({ destination, days, budget, interests })

    const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY

    if (!apiKey) {
      console.error('❌ GEMINI_API_KEY not found in environment')
      console.log('Available env vars:', Object.keys(process.env).filter(k => k.includes('GEMINI') || k.includes('API')))
      return res.status(500).json({ error: 'API key not configured. Please set GEMINI_API_KEY in .env.local' })
    }

    console.log(`📍 Generating trip for ${destination} (${days} days, INR ${budget})...`)
    console.log(`🔑 API Key loaded: ${apiKey.substring(0, 10)}...`)

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 60000)

    const requestBody = {
      contents: [{ parts: [{ text: finalPrompt }] }],
    }

    console.log(`📤 Calling Gemini API: https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`)

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
        signal: controller.signal,
      },
    )

    clearTimeout(timeoutId)

    console.log(`📥 Gemini response status: ${response.status}`)

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error('❌ Gemini API error (status:', response.status, '):', errorData)
      throw new Error(errorData?.error?.message || `Gemini API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()

    if (!data?.candidates?.[0]?.content?.parts?.[0]?.text) {
      console.error('❌ Invalid response format:', JSON.stringify(data).substring(0, 200))
      throw new Error('Invalid Gemini response format - no content generated')
    }

    const itinerary = sanitizeResponse(data.candidates[0].content.parts[0].text)

    console.log(`✅ Trip generated successfully (${itinerary.length} chars)`)

    res.json({ itinerary })
  } catch (error) {
    console.error('❌ API Error:', error.message)
    console.error('Stack:', error.stack?.substring(0, 500))

    if (error.name === 'AbortError') {
      return res.status(504).json({
        error: 'AI provider timeout. Please try again in a moment.',
      })
    }

    return res.status(500).json({ error: error.message || 'Trip generation failed' })
  }
})

// ===== HEALTH CHECK =====
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Dev API server is running' })
})

// ===== START SERVER =====
function logEnvironmentStatus() {
  const hasGeminiKey = !!(process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY)
  const hasSB_URL = !!process.env.VITE_SUPABASE_URL
  const hasSB_Key = !!process.env.VITE_SUPABASE_ANON_KEY

  console.log(`\n✅ Environment Check:`)
  console.log(`   ${hasGeminiKey ? '✓' : '✗'} GEMINI_API_KEY`)
  console.log(`   ${hasSB_URL ? '✓' : '✗'} VITE_SUPABASE_URL`)
  console.log(`   ${hasSB_Key ? '✓' : '✗'} VITE_SUPABASE_ANON_KEY`)

  if (!hasGeminiKey) {
    console.error(`\n⚠️  WARNING: GEMINI_API_KEY not found!`)
    console.error(`   Make sure .env.local exists and contains: GEMINI_API_KEY=your_key\n`)
  }
}

async function isTripMateApiAlreadyRunning(port) {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 2500)

  try {
    const response = await fetch(`http://localhost:${port}/health`, {
      signal: controller.signal,
    })

    if (!response.ok) {
      return false
    }

    const data = await response.json().catch(() => null)
    return data?.status === 'ok' && typeof data?.message === 'string'
  } catch {
    return false
  } finally {
    clearTimeout(timeoutId)
  }
}

const server = app.listen(PORT, () => {
  console.log(`\n🚀 Dev API Server running at http://localhost:${PORT}`)
  console.log(`📍 API endpoint: http://localhost:${PORT}/generate-trip`)
  logEnvironmentStatus()
  console.log(`✓ Vite should proxy /api/* to http://localhost:${PORT}\n`)
})

server.on('error', async (error) => {
  if (error?.code !== 'EADDRINUSE') {
    console.error('❌ Dev API server failed to start:', error.message)
    process.exit(1)
  }

  const alreadyRunning = await isTripMateApiAlreadyRunning(PORT)
  if (alreadyRunning) {
    console.log(`\nℹ️  Port ${PORT} is already in use by an active TripMate API server.`)
    console.log('   Reusing existing API process. Web app will continue with proxy support.\n')
    process.exit(0)
  }

  console.error(`\n❌ Port ${PORT} is in use by another process.`)
  console.error('   Stop that process or change API_PORT before running dev again.\n')
  process.exit(1)
})
