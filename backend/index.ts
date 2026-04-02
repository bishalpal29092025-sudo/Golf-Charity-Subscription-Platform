import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

// ✅ CORS (important for frontend)
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}))

// ✅ Health check
app.get('/', (c) => {
  return c.json({
    status: 'ok',
    message: 'Golf Charity API running 🚀'
  })
})

// ✅ Test API route
app.get('/api/test', (c) => {
  return c.json({
    success: true,
    message: 'API is working properly ✅'
  })
})

// ✅ START SERVER
export default {
  port: 8080,
  fetch: app.fetch,
}