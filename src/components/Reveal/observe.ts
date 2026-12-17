/**
 * M/W Design System — scroll-reveal observer
 *
 * One shared IntersectionObserver. When an element with `data-reveal` scrolls
 * into view it gets `data-revealed`, which the CSS in styles/reveal.css turns
 * into an animation. Each element animates once.
 *
 * - Elements that enter the viewport in the same frame are staggered
 *   (`--mw-reveal-index`, capped), so a screenful of content cascades in
 *   instead of appearing at once.
 * - `lines` elements have their words wrapped, then each word is tagged with
 *   its visual line (`--mw-reveal-line`) just before reveal.
 * - Does nothing for users who prefer reduced motion (the CSS also ignores
 *   them), and never hides anything unless `html.mw-js` is set.
 */

const STAGGER_CAP = 6;
const FONT_WAIT_MS = 1500;

let observer: IntersectionObserver | undefined;

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Adds `html.mw-js` (enables hidden states) and tells the page-level failsafe we're alive. */
export function enableReveal(): void {
  if (typeof document === 'undefined' || prefersReducedMotion()) return;
  (window as unknown as { __mwReveal?: boolean }).__mwReveal = true;
  document.documentElement.classList.add('mw-js');
}

// --- `lines` helpers --------------------------------------------------------

function splitWords(el: HTMLElement): void {
  if (el.hasAttribute('data-reveal-split')) return;
  const text = el.textContent?.trim() ?? '';
  if (text) el.setAttribute('aria-label', text);

  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);

  for (const node of nodes) {
    const parts = (node.nodeValue ?? '').split(/(\s+)/);
    const frag = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
        continue;
      }
      const word = document.createElement('span');
      word.className = 'mw-word';
      word.setAttribute('aria-hidden', 'true');
      const inner = document.createElement('span');
      inner.className = 'mw-word-inner';
      inner.textContent = part;
      word.appendChild(inner);
      frag.appendChild(word);
    }
    node.replaceWith(frag);
  }
  el.setAttribute('data-reveal-split', '');
}

function assignLines(el: HTMLElement): void {
  let line = -1;
  let lastTop: number | undefined;
  el.querySelectorAll<HTMLElement>('.mw-word').forEach((word) => {
    if (lastTop === undefined || Math.abs(word.offsetTop - lastTop) > 2) {
      line += 1;
      lastTop = word.offsetTop;
    }
    word.style.setProperty('--mw-reveal-line', String(line));
  });
}

// --- observer ---------------------------------------------------------------

function getObserver(): IntersectionObserver {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      const entering = entries
        .filter((e) => e.isIntersecting)
        .map((e) => e.target as HTMLElement)
        .sort((a, b) => {
          const ra = a.getBoundingClientRect();
          const rb = b.getBoundingClientRect();
          return ra.top - rb.top || ra.left - rb.left;
        });

      entering.forEach((el, i) => {
        observer?.unobserve(el);
        el.style.setProperty('--mw-reveal-index', String(Math.min(i, STAGGER_CAP)));
        if (el.dataset.reveal === 'lines') assignLines(el);
        el.setAttribute('data-revealed', '');
      });
    },
    // Trigger a little after the element crosses the bottom edge, so it
    // doesn't animate while barely visible.
    { rootMargin: '0px 0px -8% 0px', threshold: 0 },
  );
  return observer;
}

/** Start observing one element. Returns a cleanup function. */
export function observeReveal(el: HTMLElement): () => void {
  if (prefersReducedMotion() || el.hasAttribute('data-revealed')) return () => {};
  if (el.dataset.reveal === 'lines') splitWords(el);
  getObserver().observe(el);
  return () => observer?.unobserve(el);
}

/** Observe every `[data-reveal]` under `root` (after web fonts settle, so line breaks are measured correctly). */
export function initReveal(root: ParentNode = document): void {
  enableReveal();
  if (prefersReducedMotion()) return;

  const els = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
  // Wrap words now (hidden by CSS until split) …
  els.forEach((el) => el.dataset.reveal === 'lines' && splitWords(el));

  // … but wait for fonts before measuring/observing.
  const fontsReady = document.fonts?.ready ?? Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, FONT_WAIT_MS))]).then(() => {
    els.forEach((el) => observeReveal(el));
  });
}
