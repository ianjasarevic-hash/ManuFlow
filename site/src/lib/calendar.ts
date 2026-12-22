/**
 * Puts the Calendly booking calendar into a .ls-cal slot (data-src = the Calendly page).
 * prefill: name and email, so the visitor does not type them again.
 * whopInfo: details to send with the Whop "schedule" event when a call is booked.
 */
export function mountCalendar(slot: HTMLElement, prefill: { name?: string; email?: string }, whopInfo: Record<string, string> = {}) {
  const url = new URL(slot.dataset.src!);
  url.searchParams.set('embed_domain', location.hostname);
  url.searchParams.set('embed_type', 'Inline');
  url.searchParams.set('hide_event_type_details', '1'); // straight to the days
  if (prefill.name) url.searchParams.set('name', prefill.name);
  if (prefill.email) url.searchParams.set('email', prefill.email);
  const src = url.toString();
  const old = slot.querySelector('iframe');
  if (old?.src === src) return;
  old?.remove(); // name or email was changed
  const frame = document.createElement('iframe');
  frame.title = 'Pick a time for your free call';
  // Calendly reports when the days are on screen; the timer is a safety net for the "Loading" line.
  const ready = () => slot.classList.add('loaded');
  window.addEventListener('message', (e) => {
    if (e.source !== frame.contentWindow) return;
    if (e.data?.event === 'calendly.event_type_viewed') ready();
    // A call was booked: tell the Whop Pixel (only loaded after cookie consent).
    // The Calendly invitee link is unique per booking, so it doubles as the event_id.
    if (e.data?.event === 'calendly.event_scheduled') {
      const whop = (window as any).whop;
      if (!whop) return;
      const invitee: string = e.data.payload?.invitee?.uri || '';
      const info: Record<string, string> = { ...whopInfo };
      if (invitee) info.event_id = 'schedule_' + invitee.split('/').pop();
      whop.track('schedule', info);
    }
  });
  setTimeout(ready, 12000);
  slot.classList.remove('loaded');
  frame.src = src;
  slot.appendChild(frame);
}
