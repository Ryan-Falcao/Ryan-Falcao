import React, { useEffect, useRef, useState } from 'react'

export default function Reveal({
  children,
  className = '',
  variant = 'up',
  delay = 0,
  as: Tag = 'div',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const revealIfInView = () => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight + 80 && rect.bottom > -80) {
        setVisible(true)
        return true
      }
      return false
    }

    if (revealIfInView()) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' },
    )
    observer.observe(el)

    // Safety scroll listener so no section or image can ever stay hidden
    const onScroll = () => {
      if (revealIfInView()) {
        window.removeEventListener('scroll', onScroll)
        observer.disconnect()
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${variant} ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
