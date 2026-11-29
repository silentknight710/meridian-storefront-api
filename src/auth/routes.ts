import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { authenticate } from './authenticate'

export const authRoutes = Router()
const loginLimiter = rateLimit({ windowMs: 60_000, limit: 5 })

authRoutes.post('/login', loginLimiter, async (req, res) => {
  // Five attempts a minute, then they wait.
  res.json(await authenticate(req.body))
})
