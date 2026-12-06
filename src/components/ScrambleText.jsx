import React, { useEffect, useRef, useState } from 'react'

const GLYPHS = 'アイウエオカキクケコサシスセソ0123456789//[]<>'

export default function ScrambleText({ text, className = '', as: Tag = 'span' }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(text)
  const playedRef = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setDisplay(text)
      return
    }

    let frameId = 0

    const runScramble = () => {
      if (playedRef.current) return
      playedRef.current = true
      const totalFrames = 22
      let frame = 0

      const step = () => {
        frame += 1
        const progress = frame / totalFrames
        const revealCount = Math.floor(progress * text.length)

        let out = ''
        for (let i = 0; i < text.length; i++) {
          const ch = text[i]
          if (ch === ' ' || ch === '\n') {
            out += ch
          } else if (i < revealCount) {
            out += ch
          } else {
            out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          }
        }
        setDisplay(out)

        if (frame < totalFrames) {
          frameId = requestAnimationFrame(step)
        } else {
          setDisplay(text)
        }
      }

      frameId = requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runScramble()
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)

    return () => {
      cancelAnimationFrame(frameId)
      observer.disconnect()
    }
  }, [text])

  return (
    <Tag ref={ref} className={className}>
      {display}
    </Tag>
  )
}
