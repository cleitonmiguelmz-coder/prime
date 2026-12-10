import {useEffect, useRef, useState} from 'react'
const P = {
  pin: <><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 7 9-7"/></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6"/>,
  check: <path d="M5 12l5 5 9-10"/>,
  wa: <><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9 8h2l1 2.5-1.2.8a5 5 0 0 0 2.4 2.4l.8-1.2 2.5 1v2c-3.5.5-8-4-7.5-7.5z"/></>,
  scale: <path d="M12 3v18M5 21h14M5 7h14M5 7l-3 7a3 3 0 0 0 6 0L5 7zM19 7l-3 7a3 3 0 0 0 6 0l-3-7z"/>,
  target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
  brief: <><rect x="3" y="7" width="18" height="13" rx="1"/><path d="M9 7V5h6v2"/></>,
}
export const Icon = ({n, s = 20}) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>

export function Typed({words}) {
  const [i, setI] = useState(0), [t, setT] = useState(''), [del, setD] = useState(false)
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  useEffect(() => {
    if (still) return
    const w = words[i], full = !del && t === w
    const id = setTimeout(() => {
      if (full) setD(true)
      else if (!del) setT(w.slice(0, t.length + 1))
      else if (t.length === 0) { setD(false); setI((i + 1) % words.length) }
      else setT(t.slice(0, -1))
    }, full ? 1600 : del ? 40 : 95)
    return () => clearTimeout(id)
  }, [t, del, i, words, still])
  if (still) return <span className="typed" style={{border: 0, padding: 0}}>{words[0]}</span>
  // a palavra mais comprida fica invisível por baixo para reservar a largura:
  // sem isto o título muda de linha e os botões saltam a cada palavra
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a))
  return (
    <span style={{display: 'inline-grid'}} aria-label={words[0]}>
      <span className="typed" style={{gridArea: '1/1', visibility: 'hidden'}} aria-hidden="true">{longest}</span>
      <span className="typed" style={{gridArea: '1/1', justifySelf: 'start'}} aria-hidden="true">{t}</span>
    </span>)
}

export function Count({to, suffix = '+'}) {
  const r = useRef(), [n, setN] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const f = t => { const p = Math.min((t - t0) / 1600, 1); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f) }
      requestAnimationFrame(f)
    })
    io.observe(r.current)
    return () => io.disconnect()
  }, [to])
  return <span ref={r}>{n}{suffix}</span>
}

export const Banner = ({title, crumb}) => (
  <section className="pb"><div className="wrap"><h1>{title}</h1><p>Home / {crumb}</p></div></section>
)