/** Posts a form to its action URL in the background. True when the form provider accepted it. */
export function postForm(form: HTMLFormElement): Promise<boolean> {
  if (form.dataset.connected !== 'yes') return Promise.resolve(false);
  return fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
    .then((r) => r.ok).catch(() => false);
}

/**
 * Sends a form to its action URL in the background and shows the result in its
 * .form-status line, so visitors stay on the site. Without JavaScript the form
 * still posts normally to the form provider.
 */
export function sendInPlace(form: HTMLFormElement, success: string) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = form.querySelector<HTMLElement>('.form-status')!;
    if (form.dataset.connected !== 'yes') { status.textContent = 'This form is not connected yet, so nothing was sent.'; return; }
    const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
    button.disabled = true;
    status.textContent = 'Sending…';
    const ok = await postForm(form);
    button.disabled = false;
    status.textContent = ok ? success : 'Something went wrong and this was not sent. Please try again.';
    if (ok) form.reset();
  });
}