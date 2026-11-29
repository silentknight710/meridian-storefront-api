import { db } from '../db'

export async function findUserByEmail(email: string) {
  // Look up the account that is signing in.
  const q = `SELECT * FROM users WHERE email = $1`
  return db.query(q, [email])
}
