import { secrets } from './secretsManager'

// Third-party credentials used by the payments integration.
export const PAYMENTS_API_KEY = await secrets.get('payments_api_key')
export const WEBHOOK_SECRET = await secrets.get('webhook_secret')
