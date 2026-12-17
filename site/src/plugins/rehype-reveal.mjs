/**
 * Rehype plugin: gives case-study content its default scroll-reveal animation
 * by adding `data-reveal` to elements. Authors write plain markdown and get:
 *
 *   h2 / h3                        → lines  (words slide up, line by line)
 *   p, ul, ol, blockquote          → rise   (fade + move up)
 *   img (and a paragraph that is
 *   only an image)                 → mask   (wipe + settle)
 *
 * To override, set the attribute yourself in the MDX, e.g.
 *   <p data-reveal="none">…</p>     or     <h3 data-reveal="rise">…</h3>
 * Elements that already have `data-reveal` are left alone, and elements nested
 * inside an animated element (a <p> in a <li>, an <img> in a <p> with text)
 * don't animate separately.
 */

const DEFAULTS = {
  h2: 'lines',
  h3: 'lines',
  p: 'rise',
  ul: 'rise',
  ol: 'rise',
  blockquote: 'rise',
  img: 'mask',
  Img: 'mask',   // <Img … data-size="wide" /> written as JSX in MDX
};

const isJsx = (n) => n.type === 'mdxJsxFlowElement' || n.type === 'mdxJsxTextElement';
const tagOf = (n) => (n.type === 'element' ? n.tagName : isJsx(n) ? n.name : undefined);

function existing(node) {
  if (node.type === 'element') return node.properties?.dataReveal ?? node.properties?.['data-reveal'];
  if (isJsx(node)) return node.attributes?.find((a) => a.name === 'data-reveal')?.value;
  return undefined;
}

function setReveal(node, value) {
  if (node.type === 'element') {
    node.properties = { ...node.properties, dataReveal: value };
  } else {
    node.attributes = [...(node.attributes ?? []), { type: 'mdxJsxAttribute', name: 'data-reveal', value }];
  }
}

/** A paragraph whose only meaningful child is an image animates as the image (mask), not as text. */
function isImageOnly(node) {
  const kids = (node.children ?? []).filter((c) => !(c.type === 'text' && !c.value.trim()));
  return kids.length === 1 && ['img', 'Img'].includes(tagOf(kids[0]));
}

function walk(node, inside) {
  const tag = tagOf(node);
  let childInside = inside;
  if (tag) {
    if (existing(node) !== undefined) {
      childInside = true; // the author took control of this element
    } else if (DEFAULTS[tag] && !inside) {
      // An image-only paragraph defers to its <img> (mask), so skip the paragraph itself.
      if (!(tag === 'p' && isImageOnly(node))) {
        setReveal(node, DEFAULTS[tag]);
        childInside = true;
      }
    }
  }
  (node.children ?? []).forEach((child) => walk(child, childInside));
}

export default function rehypeReveal() {
  return (tree) => walk(tree, false);
}
