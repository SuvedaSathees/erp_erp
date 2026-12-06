/* ===========================================================================
   Smooth horizontal scrolling for tab bars and other short horizontal strips.
   ---------------------------------------------------------------------------
   A mouse wheel only scrolls vertically. Over a horizontal strip (a tab bar,
   a row of chips) the wheel now slides the strip with an eased animation
   instead of jumping, and the page doesn't move at the same time. When the
   strip reaches its end the wheel scrolls the page as usual. Trackpads that
   already scroll sideways keep their native scrolling.

   One listener for the whole app, so every tab bar behaves the same.
   =========================================================================== */

const MAX_STRIP_HEIGHT = 140; // taller boxes (tables, panels) keep normal wheel behaviour
const EASE = 0.2; // share of the remaining distance covered each frame

type Anim = { target: number; raf: number | null };
const anims = new WeakMap<HTMLElement, Anim>();

function maxScroll(el: HTMLElement) {
  return el.scrollWidth - el.clientWidth;
}

function findStrip(start: EventTarget | null): HTMLElement | null {
  let el = start instanceof Element ? (start as HTMLElement) : null;
  while (el && el !== document.body) {
    if (el.scrollWidth > el.clientWidth + 1 && el.clientHeight <= MAX_STRIP_HEIGHT) {
      const ox = getComputedStyle(el).overflowX;
      if (ox === "auto" || ox === "scroll") return el;
    }
    el = el.parentElement;
  }
  return null;
}

function step(el: HTMLElement) {
  const a = anims.get(el);
  if (!a) return;
  const cur = el.scrollLeft;
  const diff = a.target - cur;
  if (Math.abs(diff) < 0.5) {
    el.scrollLeft = a.target;
    a.raf = null;
    return;
  }
  el.scrollLeft = cur + diff * EASE;
  // Stuck (e.g. the strip shrank): stop instead of spinning forever.
  if (el.scrollLeft === cur) {
    a.raf = null;
    return;
  }
  a.raf = requestAnimationFrame(() => step(el));
}

function onWheel(e: WheelEvent) {
  if (e.ctrlKey || e.defaultPrevented) return; // pinch-zoom / someone else handled it
  // Sideways input (trackpad swipe, shift+wheel on some systems) is already horizontal: leave it native.
  if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
  const el = findStrip(e.target);
  if (!el) return;

  const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientWidth : 1;
  const delta = e.deltaY * unit;
  const a = anims.get(el) ?? { target: el.scrollLeft, raf: null };
  const from = a.raf === null ? el.scrollLeft : a.target;
  const max = maxScroll(el);
  // Already at the end in this direction: let the page scroll.
  if ((delta < 0 && from <= 0) || (delta > 0 && from >= max - 0.5)) return;

  e.preventDefault();
  e.stopPropagation(); // older per-bar wheel handlers must not scroll it a second time
  a.target = Math.max(0, Math.min(max, from + delta));
  anims.set(el, a);
  // The strips carry `scroll-smooth`; per-frame updates must apply instantly.
  el.style.scrollBehavior = "auto";
  if (a.raf === null) a.raf = requestAnimationFrame(() => step(el));
}

let installed = false;

/** Call once on the client. Returns a cleanup function. */
export function installSmoothTabScroll(): () => void {
  if (installed || typeof window === "undefined") return () => {};
  installed = true;
  window.addEventListener("wheel", onWheel, { passive: false, capture: true });
  return () => {
    window.removeEventListener("wheel", onWheel, { capture: true } as EventListenerOptions);
    installed = false;
  };
}
