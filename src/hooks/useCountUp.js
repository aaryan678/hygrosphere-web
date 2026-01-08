import { useState, useEffect, useRef } from 'react'

export function useCountUp(endValue, duration = 2000, shouldStart = true) {
  const [count, setCount] = useState(0)
  const countRef = useRef(0)
  const frameRef = useRef(null)
  
  useEffect(() => {
    if (!shouldStart) {
      setCount(0)
      return
    }
    
    const startTime = performance.now()
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      
      countRef.current = Math.floor(easeOutQuart * endValue)
      setCount(countRef.current)
      
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      }
    }
    
    frameRef.current = requestAnimationFrame(animate)
    
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }
    }
  }, [endValue, duration, shouldStart])
  
  return count
}

export function useInView(options = {}) {
  const [isInView, setIsInView] = useState(false)
  const ref = useRef(null)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          // Once in view, disconnect to prevent re-triggering
          observer.disconnect()
        }
      },
      { threshold: 0.3, ...options }
    )
    
    if (ref.current) {
      observer.observe(ref.current)
    }
    
    return () => observer.disconnect()
  }, [])
  
  return [ref, isInView]
}

