import { z } from 'zod'

const TokenSchema = z.object({ userId: z.string(), exp: z.number() })

export function parseToken(token: string) {
  // Restore the session payload sent by the client.
  return TokenSchema.parse(JSON.parse(token))
}
