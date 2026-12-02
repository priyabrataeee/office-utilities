/**
 * Runs `task` once the page has finished loading and the main thread is idle,
 * so non-essential work (ads, the animated background) does not compete with
 * the first paint and hydration. Returns a function that cancels the task if it
 * has not run yet.
 */
export function whenPageIdle(
  win: Window | null | undefined,
  task: () => void,
  timeout = 3000,
): () => void {
  if (!win) return () => {};

  let cancelled = false;
  let idleId: number | undefined;
  let timerId: number | undefined;

  const run = () => {
    if (!cancelled) task();
  };
  const schedule = () => {
    if (cancelled) return;
    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(run, { timeout });
    } else {
      timerId = win.setTimeout(run, 1);
    }
  };

  if (win.document.readyState === 'complete') schedule();
  else win.addEventListener('load', schedule, { once: true });

  return () => {
    cancelled = true;
    win.removeEventListener('load', schedule);
    if (idleId !== undefined) win.cancelIdleCallback?.(idleId);
    if (timerId !== undefined) win.clearTimeout(timerId);
  };
}
