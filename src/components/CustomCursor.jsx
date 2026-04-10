import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef      = useRef(null)
  const followerRef = useRef(null)
  const mousePos    = useRef({ x: 0, y: 0 })
  const followerPos = useRef({ x: 0, y: 0 })
  const rafRef      = useRef(null)

  useEffect(() => {
    const onMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px'
        dotRef.current.style.top  = e.clientY + 'px'
      }
    }

    const loop = () => {
      followerPos.current.x += (mousePos.current.x - followerPos.current.x) * 0.12
      followerPos.current.y += (mousePos.current.y - followerPos.current.y) * 0.12
      if (followerRef.current) {
        followerRef.current.style.left = followerPos.current.x + 'px'
        followerRef.current.style.top  = followerPos.current.y + 'px'
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    const onEnter = () => {
      if (followerRef.current) {
        followerRef.current.style.width  = '60px'
        followerRef.current.style.height = '60px'
        followerRef.current.style.borderColor = 'rgba(0,201,167,0.8)'
      }
    }

    const onLeave = () => {
      if (followerRef.current) {
        followerRef.current.style.width  = '36px'
        followerRef.current.style.height = '36px'
        followerRef.current.style.borderColor = 'rgba(0,201,167,0.5)'
      }
    }

    window.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button, [data-hover]').forEach((el) => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div id="custom-cursor" ref={dotRef} />
      <div id="cursor-follower" ref={followerRef} />
    </>
  )
}
