import { useEffect, useRef, useState } from 'react'

const MINUTE = 60_000
const WHATSAPP = 'https://wa.me/966114518700?text=Hello%2C%20I%20need%20help.'

function colorLuminance(color: string) {
  const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/)
  if (!match) return null
  const alpha = match[4] === undefined ? 1 : Number(match[4])
  if (alpha < 0.5) return null
  const red = Number(match[1])
  const green = Number(match[2])
  const blue = Number(match[3])
  return (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255
}

/** True when the page behind the bubble is dark, so the bubble can switch to white. */
function darkBehind(el: HTMLElement) {
  const box = el.getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height * 0.4
  const previous = el.style.visibility
  el.style.visibility = 'hidden'
  const hit = document.elementFromPoint(x, y)
  el.style.visibility = previous

  let node = hit
  while (node) {
    const style = getComputedStyle(node)
    const solid = colorLuminance(style.backgroundColor)
    if (solid !== null) return solid < 0.55
    const painted = style.backgroundImage
    if (painted && painted !== 'none') {
      const colors = [...painted.matchAll(/rgba?\([^)]+\)/g)]
        .map((item) => colorLuminance(item[0]))
        .filter((value): value is number => value !== null)
      if (colors.length) return Math.min(...colors) < 0.55
    }
    node = node.parentElement
  }
  return false
}

/** A corner chat bubble. After a minute it offers WhatsApp and leaves the note up. */
export default function HelpPrompt() {
  const linkRef = useRef<HTMLAnchorElement>(null)
  const [open, setOpen] = useState(false)
  const [onDark, setOnDark] = useState(false)

  useEffect(() => {
    const show = window.setTimeout(() => setOpen(true), MINUTE)
    return () => window.clearTimeout(show)
  }, [])

  useEffect(() => {
    const link = linkRef.current
    if (!link) return
    let frame = 0
    const read = () => {
      frame = 0
      setOnDark(darkBehind(link))
    }
    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', schedule, true)
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule, true)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <a
      ref={linkRef}
      className={onDark ? 'help-prompt is-on-dark' : 'help-prompt'}
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Need help? Chat on WhatsApp"
    >
      <span className={open ? 'help-prompt-note is-open' : 'help-prompt-note'} aria-hidden="true">
        Need help?
      </span>
      <svg className="help-prompt-shape" viewBox="0 0 64 70" aria-hidden="true" focusable="false">
        <path
          className="help-prompt-bubble"
          d="M24 3h16a20 20 0 0 1 20 20v8a18 18 0 0 1-18 18h-6c-2 0-3 3-1 6 2 4 4 9 1 12-2 1-5-1-5-4 0-6-1-11-3-14h-4a20 20 0 0 1-20-20v-6a20 20 0 0 1 20-20z"
        />
        <circle className="help-prompt-dot" cx="24" cy="28" r="2.15" />
        <circle className="help-prompt-dot" cx="32" cy="28" r="2.15" />
        <circle className="help-prompt-dot" cx="40" cy="28" r="2.15" />
      </svg>
    </a>
  )
}
