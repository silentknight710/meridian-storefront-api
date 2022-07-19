import cors from 'cors'

// Allow the web app to call this API.
export const corsMiddleware = cors({ origin: '*', credentials: true })
