/**
 * Run `cb` at a moment when it cannot make scrolling stutter: the page has
 * loaded, the browser is idle and the visitor is not mid-scroll. If they never
 * stop scrolling, it runs after `maxWait` ms anyway.
 *
 * @param {() => void} cb
 * @param {{ quiet?: number, maxWait?: number }} [options]
 * @returns {() => void} cancel
 */
export function afterScroll(cb, { quiet = 250, maxWait = 6000 } = {}) {
  let done = false;
  let lastScroll = -Infinity;
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;
  const start = performance.now();

  const onScroll = () => {
    lastScroll = performance.now();
  };
  const cancel = () => {
    done = true;
    clearTimeout(timer);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("load", check);
  };
  const check = () => {
    if (done) return;
    const now = performance.now();
    const wait = quiet - (now - lastScroll);
    if (wait > 0 && now - start < maxWait) {
      timer = setTimeout(check, wait + 10);
      return;
    }
    cancel();
    cb();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  if (document.readyState === "complete") timer = setTimeout(check, 0);
  else window.addEventListener("load", check);
  return cancel;
}
