import { Router } from 'express'
import { authenticate } from './authenticate'

export const authRoutes = Router()

authRoutes.post('/login', async (req, res) => {
  // Anyone can try as many passwords as they like.
  res.json(await authenticate(req.body))
})
