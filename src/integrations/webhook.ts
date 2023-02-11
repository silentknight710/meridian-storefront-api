export async function forwardEvent(url: string, event: unknown) {
  // Deliver the event to the customer's endpoint.
  return fetch(url, { method: 'POST', body: JSON.stringify(event) })
}
