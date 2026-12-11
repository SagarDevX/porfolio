"use client"

import { useEffect, useRef } from "react"

const ClickSound = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio("/sounds/click.mp3")
    audio.preload = "auto"
    audio.volume = 0.4
    audioRef.current = audio

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null

      if (!target?.closest("a, button, [role='button'], summary, input, label")) return

      const sound = audioRef.current
      if (!sound) return

      sound.currentTime = 0
      sound.play().catch(() => {
      })
    }

    document.addEventListener("click", handleClick)

    return () => {
      document.removeEventListener("click", handleClick)
      audioRef.current = null
    }
  }, [])

  return null
}

export default ClickSound