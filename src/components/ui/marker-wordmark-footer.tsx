"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

/**
 * MarkerWordmarkFooter
 *
 * A closing footer built around one bold idea: a huge, hand-lettered, marker-weight
 * two-line wordmark whose letters are tilted and shifted one by one so they lock into each
 * other. Under it sit four quiet columns of links and a thin copyright strip.
 *
 * Styled to match the portfolio's editorial light palette (`#fbfaf7` canvas, `#141414` ink,
 * `#e8e6e0` / `#ebe9e4` dividers, `#787773` / `#8b8a87` muted labels, and Inter via `--font-inter`).
 */

export interface MarkerLink {
  label: string
  href: string
}

export interface MarkerColumn {
  title: string
  links: MarkerLink[]
}

export interface MarkerLine {
  text: string
  indent: number
}

export interface MarkerWordmarkFooterProps {
  /** Wide-viewport wordmark lines (width >= 640px). */
  lines?: MarkerLine[]
  /** Narrow-viewport wordmark lines (width < 640px). */
  narrowLines?: MarkerLine[]
  /** Three link columns; the fourth column (contact) is built from the props below. */
  columns?: MarkerColumn[]
  /** Address that the contact column copies to the clipboard. */
  email?: string
  /** IANA zone for the live clock and the short label shown after the time. */
  timeZone?: string
  zoneLabel?: string
  /** Availability line. Pass an empty string to hide it. */
  availability?: string
  /** Optional subtitle displayed beneath the wordmark or inside the contact column. */
  owner?: string
  year?: number
  /** Optional extra controls rendered on the right side of the bottom strip. */
  stripExtras?: ReactNode
  /** Footer height, a definite length. */
  height?: string
  className?: string
  style?: CSSProperties
}

// #region lettering
export interface Glyph {
  d: string
  w: number
  asc: boolean
  desc?: boolean
}

/** Marker lettering, baseline y = 0, x-height 112, ascender 196. Stroke width is applied in the SVG. */
export const GLYPHS: Record<string, Glyph> = {
  a: {
    d: "M96 -60 C96 -98 76 -112 54 -112 C26 -112 8 -90 8 -56 C8 -22 26 0 54 0 C78 0 94 -16 96 -60 M100 -112 L94 0",
    w: 108,
    asc: false,
  },
  b: {
    d: "M12 -196 L6 0 M10 -60 C10 -98 30 -112 54 -112 C82 -112 100 -90 100 -56 C100 -22 82 0 54 0 C30 0 12 -16 10 -60",
    w: 108,
    asc: true,
  },
  d: {
    d: "M96 -60 C96 -98 76 -112 54 -112 C26 -112 8 -90 8 -56 C8 -22 26 0 54 0 C78 0 94 -16 96 -60 M100 -196 L94 0",
    w: 108,
    asc: true,
  },
  e: {
    d: "M12 -58 L96 -68 C96 -104 74 -116 52 -116 C26 -116 8 -92 8 -58 C8 -24 28 0 56 0 C78 0 92 -12 100 -28",
    w: 108,
    asc: false,
  },
  h: {
    d: "M12 -196 L5 0 M10 -66 C20 -104 44 -114 64 -114 C88 -114 98 -94 96 -58 L93 0",
    w: 104,
    asc: true,
  },
  i: {
    d: "M34 -112 L30 0 M38 -174 L38 -170",
    w: 66,
    asc: true,
  },
  j: {
    d: "M52 -112 L46 22 C44 50 28 62 8 54 M56 -174 L56 -170",
    w: 80,
    asc: true,
    desc: true,
  },
  k: {
    d: "M12 -196 L4 0 M90 -112 L12 -46 M40 -72 L96 0",
    w: 100,
    asc: true,
  },
  l: {
    d: "M30 -196 L23 -14 C23 -3 29 0 38 0",
    w: 62,
    asc: true,
  },
  n: {
    d: "M12 -112 L5 0 M10 -66 C20 -104 44 -114 64 -114 C88 -114 98 -94 96 -58 L93 0",
    w: 104,
    asc: false,
  },
  r: {
    d: "M10 -112 L5 0 M10 -62 C18 -98 40 -114 72 -106",
    w: 78,
    asc: false,
  },
  s: {
    d: "M90 -98 C72 -120 26 -122 24 -86 C22 -56 88 -62 86 -28 C84 2 32 6 8 -16",
    w: 98,
    asc: false,
  },
  w: {
    d: "M6 -112 L26 0 L54 -82 L82 0 L102 -112",
    w: 108,
    asc: false,
  },
}

/** Per-letter hand: rotation (deg), vertical shift and extra advance, cycled over the whole word. */
export const HAND: { r: number; dy: number; adv: number }[] = [
  { r: -10, dy: 8, adv: -8 },
  { r: 7, dy: -10, adv: -12 },
  { r: -6, dy: 12, adv: -6 },
  { r: 9, dy: -6, adv: -14 },
  { r: -8, dy: 10, adv: -8 },
  { r: 12, dy: -12, adv: -10 },
  { r: -7, dy: 6, adv: -8 },
  { r: 8, dy: -8, adv: -14 },
  { r: -11, dy: 11, adv: -6 },
  { r: 6, dy: -6, adv: -10 },
  { r: -9, dy: 8, adv: -8 },
]

export const SX = 1.5
export const STROKE = 30
/** Each letter carries a background-colored outline this much wider than its ink, so overlapping letters cut clean gaps. */
export const KNOCKOUT = 16

export interface Placed {
  ch: string
  strokes: string[]
  x: number
  y: number
  w: number
  r: number
  cx: number
  cy: number
  i: number
}

export interface Lettering {
  letters: Placed[]
  vb: { x: number; y: number; w: number; h: number }
}

/** Lays lines of letters out. Each line has an indent; ascender lines get extra headroom. */
export function layoutLines(lines: MarkerLine[]): Lettering {
  const letters: Placed[] = []
  let base = 0
  let n = 0
  let minX = Infinity
  let maxX = -Infinity
  let top = Infinity
  let bot = -Infinity
  lines.forEach((line, li) => {
    const text = line.text.toLowerCase()
    const chars = Array.from(text)
    const asc = chars.some((c) => GLYPHS[c] && GLYPHS[c].asc)
    if (li > 0) base += asc ? 228 : 128
    let x = line.indent
    for (let ci = 0; ci < chars.length; ci++) {
      const ch = chars[ci]
      const g = GLYPHS[ch]
      if (!g) {
        if (ch === " ") x += 48
        continue
      }
      const h = HAND[n % HAND.length]
      const w = g.w * SX
      const y = base + h.dy
      letters.push({
        ch,
        strokes: g.d.split(/(?=M)/).map((t) => t.trim()),
        x,
        y,
        w,
        r: h.r,
        cx: x + w / 2,
        cy: y - 60,
        i: n,
      })
      minX = Math.min(minX, x)
      maxX = Math.max(maxX, x + w)
      top = Math.min(top, y - (g.asc ? 196 : 116))
      bot = Math.max(bot, y + (g.desc ? 66 : 20))
      x += w + h.adv
      n++
    }
  })
  if (letters.length === 0) {
    return { letters, vb: { x: 0, y: 0, w: 100, h: 100 } }
  }
  const pad = 28
  const vx = minX - pad
  const vy = top - pad
  return { letters, vb: { x: vx, y: vy, w: maxX - minX + pad * 2, h: bot - top + pad * 2 } }
}

export const WIDE: MarkerLine[] = [
  { text: "abhiral", indent: 0 },
  { text: "jain", indent: 280 },
]
export const NARROW: MarkerLine[] = [
  { text: "abhi", indent: 0 },
  { text: "ral", indent: 150 },
  { text: "jain", indent: 36 },
]

/** A damped spring step. Time based, so it feels the same at 60 and 144 Hz. */
export function springStep(s: { p: number; v: number }, target: number, k: number, c: number, dt: number): void {
  const a = k * (target - s.p) - c * s.v
  s.v += a * dt
  s.p += s.v * dt
}
// #endregion

const SPRING_K = 70
const SPRING_C = 2 * Math.sqrt(SPRING_K) * 0.62

const DEFAULT_COLUMNS: MarkerColumn[] = [
  {
    title: "Index",
    links: [
      { label: "Home", href: "/#top" },
      { label: "About", href: "/#about" },
      { label: "Experience", href: "/#experience" },
      { label: "Projects", href: "/#projects" },
      { label: "Skills", href: "/#skills" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "GitHub", href: "https://github.com/AbhiralJain07" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/jainabhiral/" },
      { label: "Resume", href: "/Abhiral_Jain_Resume.pdf" },
    ],
  },
  {
    title: "Projects",
    links: [
      { label: "Atithi", href: "https://visitor-management-system-ochre.vercel.app" },
      { label: "CrashRisk", href: "https://crashrisk.onrender.com" },
      { label: "ITSM", href: "https://github.com/AbhiralJain07/ITSM" },
    ],
  },
]

const INK = "var(--accent, #141414)"
const BG = "var(--background, #fbfaf7)"

const CSS =
  ".mwf-root{position:relative;isolation:isolate;overflow:hidden;box-sizing:border-box;width:100%;display:flex;flex-direction:column;background:var(--background,#fbfaf7);color:var(--foreground,#121212);border-top:1px solid #e8e6e0;font-family:var(--font-inter),Inter,system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;touch-action:pan-y}" +
  ".mwf-root *,.mwf-root *::before,.mwf-root *::after{box-sizing:border-box}" +
  ".mwf-inner{width:100%;max-width:1272px;margin:0 auto;flex:1 1 auto;display:flex;flex-direction:column}" +
  ".mwf-stage{position:relative;flex:1 1 auto;min-height:220px;display:block}" +
  ".mwf-svg{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;display:block;overflow:visible}" +
  ".mwf-in,.mwf-in>g{transform-box:fill-box;transform-origin:center}" +
  ".mwf-in{opacity:0;transform:translateY(34px);transition:opacity .35s ease,transform 1.2s cubic-bezier(.2,.7,.1,1);transition-delay:calc(var(--i) * 95ms + 80ms)}" +
  ".mwf-on .mwf-in{opacity:1;transform:none}" +
  ".mwf-dr{stroke-dasharray:1 2;stroke-dashoffset:1.05;transition:stroke-dashoffset .8s cubic-bezier(.6,0,.3,1);transition-delay:calc(var(--i) * 95ms + var(--j) * 170ms + 120ms)}" +
  ".mwf-on .mwf-dr{stroke-dashoffset:0}" +
  ".mwf-l{touch-action:none}" +
  ".mwf-rise{opacity:0;transform:translateY(14px);transition:opacity .9s cubic-bezier(.2,.7,.1,1),transform .9s cubic-bezier(.2,.7,.1,1);transition-delay:calc(1050ms + var(--i) * 80ms)}" +
  ".mwf-on .mwf-rise{opacity:1;transform:none}" +
  ".mwf-link{position:relative;display:inline-block;padding:1px 0;transition:transform .45s cubic-bezier(.2,.7,.1,1),color .25s ease}" +
  ".mwf-link::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right center;transition:transform .5s cubic-bezier(.2,.7,.1,1)}" +
  ".mwf-link:hover,.mwf-link:focus-visible{transform:translateX(3px);color:#121212}" +
  ".mwf-link:hover::after,.mwf-link:focus-visible::after{transform:scaleX(1);transform-origin:left center}" +
  ".mwf-root a:focus-visible,.mwf-root button:focus-visible{outline:2px solid #141414;outline-offset:4px;border-radius:4px}" +
  ".mwf-mail{position:relative;display:inline-grid;text-align:left}" +
  ".mwf-mail>span{grid-area:1/1;transition:opacity .35s ease,transform .45s cubic-bezier(.2,.7,.1,1)}" +
  ".mwf-mail .mwf-done{opacity:0;transform:translateY(6px);color:#047857}" +
  ".mwf-mail.is-copied .mwf-addr{opacity:0;transform:translateY(-6px)}" +
  ".mwf-mail.is-copied .mwf-done{opacity:1;transform:none}" +
  ".mwf-dot{position:relative;flex:none;width:7px;height:7px;border-radius:50%;background:#10b981}" +
  ".mwf-dot::after{content:'';position:absolute;inset:-4px;border-radius:50%;border:1px solid #10b981;opacity:0;animation:mwf-ping 2.8s ease-out infinite}" +
  "@keyframes mwf-ping{0%{opacity:.65;transform:scale(.5)}100%{opacity:0;transform:scale(1.6)}}" +
  ".mwf-top svg{width:13px;height:13px;transition:transform .5s cubic-bezier(.2,.7,.1,1)}" +
  ".mwf-top:hover svg,.mwf-top:focus-visible svg{transform:translateY(-2.5px)}" +
  "@media (max-width:640px){.mwf-stage{min-height:240px}}" +
  "@media (prefers-reduced-motion: reduce){.mwf-in,.mwf-rise{opacity:1;transform:none;transition:none}.mwf-dr{stroke-dashoffset:0;transition:none}.mwf-dot::after{animation:none}.mwf-link,.mwf-link::after,.mwf-top svg{transition:none}}"

function useNarrow(ref: { current: HTMLElement | null }): boolean {
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const read = () => setNarrow(el.clientWidth < 640)
    read()
    const ro = new ResizeObserver(read)
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return narrow
}

export default function MarkerWordmarkFooter({
  lines = WIDE,
  narrowLines = NARROW,
  columns = DEFAULT_COLUMNS,
  email = "jainabhiral7@gmail.com",
  timeZone = "Asia/Kolkata",
  zoneLabel = "IST",
  availability = "Available for work",
  owner = "Abhiral Jain",
  year = 2026,
  stripExtras,
  height = "min(82svh, 680px)",
  className,
  style,
}: MarkerWordmarkFooterProps) {
  const rootRef = useRef(null as HTMLElement | null)
  const svgRef = useRef(null as SVGSVGElement | null)
  const gRefs = useRef([] as (SVGGElement | null)[])
  const springs = useRef([] as { x: { p: number; v: number }; y: { p: number; v: number }; r: { p: number; v: number } }[])
  const pointer = useRef({ x: 0, y: 0, active: false })
  const raf = useRef(0)
  const last = useRef(0)
  const kick = useRef({ x: 0, y: 0, power: 0, at: 0 })
  const drag = useRef({ i: -1, gx: 0, gy: 0 })
  const [on, setOn] = useState(false)
  const [copied, setCopied] = useState(false)
  const [time, setTime] = useState("")
  const narrow = useNarrow(rootRef)

  const lay = layoutLines(narrow ? narrowLines : lines)

  // build in once, when a quarter of the footer is on screen
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    if (typeof IntersectionObserver === "undefined") {
      setOn(true)
      return
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setOn(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // live clock
  useEffect(() => {
    const read = () => {
      try {
        setTime(
          new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            timeZone,
          }).format(new Date()),
        )
      } catch {
        setTime("")
      }
    }
    read()
    const id = window.setInterval(read, 15000)
    return () => window.clearInterval(id)
  }, [timeZone])

  // letters: damped springs toward the pointer
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    springs.current = lay.letters.map(() => ({ x: { p: 0, v: 0 }, y: { p: 0, v: 0 }, r: { p: 0, v: 0 } }))
    gRefs.current.forEach((g) => g && (g.style.transform = ""))
    const frame = (now: number) => {
      const dt = Math.min(0.033, Math.max(0.001, (now - last.current) / 1000))
      last.current = now
      let busy = false
      const kk = kick.current
      const kickAge = (now - kk.at) / 1000
      lay.letters.forEach((l, i) => {
        const s = springs.current[i]
        const g = gRefs.current[i]
        if (!s || !g) return
        let tx = 0
        let ty = 0
        let tr = 0
        let k = SPRING_K
        let c = SPRING_C
        const dr = drag.current
        if (dr.i === i) {
          // held: follow the pointer on a stiffer spring and swing with the hand's speed
          tx = Math.max(-320, Math.min(320, pointer.current.x - dr.gx))
          ty = Math.max(-260, Math.min(220, pointer.current.y - dr.gy))
          tr = Math.max(-22, Math.min(22, s.x.v * 0.03))
          k = 210
          c = 2 * Math.sqrt(k) * 0.9
        } else if (pointer.current.active && dr.i < 0) {
          const dx = pointer.current.x - l.cx
          const dy = pointer.current.y - l.cy
          const f = Math.exp(-(dx * dx + dy * dy) / (2 * 230 * 230))
          tr = Math.max(-1, Math.min(1, dx / 260)) * f * 9
          tx = Math.max(-1, Math.min(1, dx / 260)) * f * 14
          ty = -f * 20
        }
        if (kk.power > 0 && kickAge < 0.05) {
          const dx = l.cx - kk.x
          const dy = l.cy - kk.y
          const f = Math.exp(-(dx * dx + dy * dy) / (2 * 200 * 200))
          s.y.v += 520 * f * kk.power
          s.r.v += (dx >= 0 ? 1 : -1) * 260 * f * kk.power
        }
        springStep(s.x, tx, k, c, dt)
        springStep(s.y, ty, k, c, dt)
        springStep(s.r, tr, k * 0.8, c * 0.9, dt)
        g.style.transform =
          "translate(" + s.x.p.toFixed(2) + "px," + s.y.p.toFixed(2) + "px) rotate(" + s.r.p.toFixed(2) + "deg)"
        if (
          Math.abs(s.x.p) + Math.abs(s.y.p) + Math.abs(s.r.p) + Math.abs(s.x.v) + Math.abs(s.y.v) + Math.abs(s.r.v) >
          0.02
        )
          busy = true
      })
      kk.power = 0
      raf.current = busy || pointer.current.active || drag.current.i >= 0 ? requestAnimationFrame(frame) : 0
    }
    const wake = () => {
      if (reduce.matches || raf.current) return
      last.current = performance.now()
      raf.current = requestAnimationFrame(frame)
    }
    const toSvg = (cx: number, cy: number) => {
      const svg = svgRef.current
      const m = svg && svg.getScreenCTM()
      if (!svg || !m) return null
      const p = svg.createSVGPoint()
      p.x = cx
      p.y = cy
      return p.matrixTransform(m.inverse())
    }
    const root = rootRef.current
    if (!root) return
    const move = (e: PointerEvent) => {
      const p = toSvg(e.clientX, e.clientY)
      if (!p) return
      pointer.current.x = p.x
      pointer.current.y = p.y
      pointer.current.active = true
      wake()
    }
    const leave = () => {
      pointer.current.active = false
      wake()
    }
    const down = (e: PointerEvent) => {
      const p = toSvg(e.clientX, e.clientY)
      if (!p || reduce.matches || e.button > 0) return
      const t = e.target as Element | null
      const hit = t && t.closest ? (t.closest("[data-i]") as SVGGElement | null) : null
      pointer.current.x = p.x
      pointer.current.y = p.y
      pointer.current.active = true
      if (hit) {
        // pick the letter up where it is now, so it never jumps to the pointer
        const i = Number(hit.getAttribute("data-i"))
        const s = springs.current[i]
        if (!s) return
        drag.current = { i, gx: p.x - s.x.p, gy: p.y - s.y.p }
        root.setAttribute("data-drag", "")
        try {
          root.setPointerCapture(e.pointerId)
        } catch {
          /* capture is a nicety */
        }
        e.preventDefault()
      } else if (t && t.closest && t.closest(".mwf-stage")) {
        kick.current = { x: p.x, y: p.y, power: 1, at: performance.now() }
      }
      wake()
    }
    const up = () => {
      if (drag.current.i < 0) return
      drag.current = { i: -1, gx: 0, gy: 0 }
      root.removeAttribute("data-drag")
      wake()
    }
    root.addEventListener("pointermove", move)
    root.addEventListener("pointerleave", leave)
    root.addEventListener("pointerdown", down)
    root.addEventListener("pointerup", up)
    root.addEventListener("pointercancel", up)
    return () => {
      root.removeEventListener("pointerup", up)
      root.removeEventListener("pointercancel", up)
      root.removeEventListener("pointermove", move)
      root.removeEventListener("pointerleave", leave)
      root.removeEventListener("pointerdown", down)
      if (raf.current) cancelAnimationFrame(raf.current)
      raf.current = 0
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [narrow, lines, narrowLines])

  const copyTimer = useRef(0)
  const copy = async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(email)
      ok = true
    } catch {
      try {
        const ta = document.createElement("textarea")
        ta.value = email
        ta.setAttribute("readonly", "")
        ta.style.position = "fixed"
        ta.style.opacity = "0"
        document.body.appendChild(ta)
        ta.select()
        ok = document.execCommand("copy")
        document.body.removeChild(ta)
      } catch {
        ok = false
      }
    }
    if (ok) {
      setCopied(true)
      window.clearTimeout(copyTimer.current)
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000)
    }
  }
  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
  }

  const rootStyle: CSSProperties = { minHeight: height, ...style }
  const vb = lay.vb

  return (
    <footer
      ref={rootRef}
      className={
        "mwf-root bg-[#fbfaf7] text-[#121212] border-t border-[#e8e6e0] px-6 md:px-14 pt-14 md:pt-20 pb-10 " +
        (on ? "mwf-on " : "") +
        (className || "")
      }
      style={rootStyle}
      aria-label="Footer"
    >
      <style>{CSS}</style>
      <div className="mwf-inner">
        <div className="mwf-stage">
          <svg
            ref={svgRef}
            className="mwf-svg"
            viewBox={vb.x + " " + vb.y + " " + vb.w + " " + vb.h}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={owner}
            fill="none"
            stroke={INK}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {lay.letters.map((l, i) => (
              <g
                key={String(narrow) + "-" + i}
                transform={
                  "translate(" +
                  l.x.toFixed(1) +
                  " " +
                  l.y.toFixed(1) +
                  ") rotate(" +
                  l.r +
                  " " +
                  (l.w / 2).toFixed(1) +
                  " -60)"
                }
              >
                <g className="mwf-in" style={{ "--i": i } as CSSProperties}>
                  <g
                    className="mwf-l"
                    data-i={i}
                    data-hover
                    ref={(el) => {
                      gRefs.current[i] = el
                    }}
                  >
                    <g transform={"scale(" + SX + " 1)"}>
                      {l.strokes.map((d, j) => (
                        <path
                          key={"k" + j}
                          className="mwf-dr"
                          d={d}
                          pathLength={1}
                          stroke={BG}
                          strokeWidth={STROKE + KNOCKOUT}
                          style={{ "--j": j } as CSSProperties}
                        />
                      ))}
                      {l.strokes.map((d, j) => (
                        <path key={"i" + j} className="mwf-dr" d={d} pathLength={1} style={{ "--j": j } as CSSProperties} />
                      ))}
                    </g>
                  </g>
                </g>
              </g>
            ))}
          </svg>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-8 pt-10 md:pt-14">
          {columns.map((c, ci) => (
            <nav key={c.title} className="mwf-rise" style={{ "--i": ci } as CSSProperties} aria-label={c.title}>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#787773] mb-3.5 flex items-center gap-2">
                <span className="w-3.5 h-[1.5px] bg-[#d9d7d2] rounded-full" aria-hidden="true" />
                {c.title}
              </p>
              <ul className="space-y-1.5 text-[13.5px] font-medium text-[#1b1b1b]/80">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      className="mwf-link hover:text-[#121212]"
                      href={l.href}
                      {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="mwf-rise col-span-2 sm:col-span-3 md:col-span-1" style={{ "--i": columns.length } as CSSProperties}>
            <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#787773] mb-3.5 flex items-center gap-2">
              <span className="w-3.5 h-[1.5px] bg-[#d9d7d2] rounded-full" aria-hidden="true" />
              Say hello
            </p>
            <button
              type="button"
              className={"mwf-mail mwf-link text-[13.5px] font-medium text-[#141414] " + (copied ? "is-copied" : "")}
              onClick={copy}
              aria-label={"Copy email address " + email}
            >
              <span className="mwf-addr">{email}</span>
              <span className="mwf-done" aria-hidden="true">
                Copied to clipboard
              </span>
            </button>
            <span className="sr-only" role="status">
              {copied ? "Email address copied" : ""}
            </span>
            {time ? (
              <p className="mt-3.5 text-[13px] text-[#5c5b57] tabular-nums">
                {time} {zoneLabel}
              </p>
            ) : null}
            {availability ? (
              <p className="mt-1.5 flex items-center gap-2.5 text-[13px] text-[#5c5b57]">
                <span className="mwf-dot" aria-hidden="true" />
                {availability}
              </p>
            ) : null}
          </div>
        </div>

        <div
          className="mwf-rise mt-10 md:mt-12 pt-6 border-t border-[#ebe9e4] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#8b8a87]"
          style={{ "--i": columns.length + 1 } as CSSProperties}
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              className="mwf-top inline-flex items-center gap-2 font-medium text-[#141414] hover:opacity-75 transition-opacity"
              onClick={toTop}
            >
              <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M6 11V1.5M2 5.5l4-4 4 4" />
              </svg>
              Back to top
            </button>
            <p>© {year} {owner}. All rights reserved.</p>
          </div>
          {stripExtras ? (
            <div className="flex flex-wrap items-center gap-3">{stripExtras}</div>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
