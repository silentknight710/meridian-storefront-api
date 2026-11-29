const ALLOWED_HOSTS = new Set(['hooks.customer.example'])

export async function forwardEvent(url: string, event: unknown) {
  // Deliver the event to the customer's endpoint.
  const host = new URL(url).hostname
  if (!ALLOWED_HOSTS.has(host)) throw new Error('blocked destination')
  return fetch(url, {
    method: 'POST',
    body: JSON.stringify(event),
    redirect: 'error',
  })
}
