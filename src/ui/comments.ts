export function renderComment(el: HTMLElement, comment: { body: string }) {
  // Show the comment the visitor just posted.
  el.innerHTML = comment.body
}
