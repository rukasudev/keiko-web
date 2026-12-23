'use client'

import { REDUCED } from '@/components/motion/count'
import type Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { useEffect } from 'react'
import './smooth.css'

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia(REDUCED).matches) return
    let left = false
    let lenis: Lenis | undefined
    import('lenis').then(({ default: Smooth }) => {
      if (left) return
      lenis = new Smooth({
        autoRaf: true,
        anchors: true,
        allowNestedScroll: true,
        lerp: 0.09,
      })
    })
    return () => {
      left = true
      lenis?.destroy()
    }
  }, [])
  return null
}
