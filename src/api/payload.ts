import { unserialize } from 'node-serialize'

export function parseToken(token: string) {
  // Restore the session payload sent by the client.
  return unserialize(token)
}
