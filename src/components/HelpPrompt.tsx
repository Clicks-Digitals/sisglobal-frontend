import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

import chatIconNavy from '@/assets/chat-icon-navy.png'
import chatIconWhite from '@/assets/chat-icon-white.png'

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
  let hit = document.elementFromPoint(x, y)
  el.style.visibility = previous

  if (hit?.closest('.page-curtain')) {
    const curtain = document.querySelector<HTMLElement>('.page-curtain')
    if (curtain) {
      const curtainVisibility = curtain.style.visibility
      curtain.style.visibility = 'hidden'
      hit = document.elementFromPoint(x, y)
      curtain.style.visibility = curtainVisibility
    }
  }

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
  const { pathname } = useLocation()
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
    const started = Date.now()
    const settle = window.setInterval(() => {
      read()
      if (Date.now() - started > 1000) window.clearInterval(settle)
    }, 120)
    window.addEventListener('scroll', schedule, true)
    window.addEventListener('resize', schedule)
    return () => {
      window.clearInterval(settle)
      window.removeEventListener('scroll', schedule, true)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [pathname])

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
      <img className="help-prompt-icon help-prompt-icon-navy" src={chatIconNavy} alt="" />
      <img className="help-prompt-icon help-prompt-icon-white" src={chatIconWhite} alt="" />
    </a>
  )
}
