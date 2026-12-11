import type { PointerEvent } from 'react'

/**
 * Pointer handler for `.spotlight` cards: writes the cursor position into CSS
 * variables so the glow follows the mouse. Only touches two custom properties
 * on the hovered element, so no React re-render and no layout work.
 */
export function onSpotlightMove(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return
  const el = event.currentTarget
  const rect = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  el.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
