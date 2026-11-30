import { useRef, useState, useEffect } from "react"
import styles from "./Video.module.scss"

type Props = {
  id: string
  isAutoplay?: boolean
}

export const Video = ({ id, isAutoplay = false }: Props) => {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)
  const [isReducedMotion, setIsReducedMotion] = useState(false)

  useEffect(() => {
    if (!isAutoplay || !wrapRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsReducedMotion(
          window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        )
        setIsInView(true)
        observer.disconnect()
      },
      { threshold: 0.15 },
    )
    observer.observe(wrapRef.current)

    return () => observer.disconnect()
  }, [isAutoplay])

  // Note: Autoplay will only work if video is by default set to mute
  // Note: Loop only works if we've defined a playlist
  // Note: Keep the player controls, autoplaying video must be possible to pause (WCAG 2.2.2)
  const autoplayParams =
    isAutoplay && !isReducedMotion
      ? `&autoplay=1&mute=1&loop=1&playlist=${id}`
      : ""

  return (
    <div className={styles.wrap} ref={wrapRef}>
      {/* The YouTube player is heavy, so wait until an autoplaying video is visible */}
      {(!isAutoplay || isInView) && (
        <iframe
          className={styles.video}
          src={`https://www.youtube-nocookie.com/embed/${id}?rel=0${autoplayParams}`}
          title="Video fra YouTube"
          loading="lazy"
          allow="encrypted-media"
          allowFullScreen
        ></iframe>
      )}
    </div>
  )
}
