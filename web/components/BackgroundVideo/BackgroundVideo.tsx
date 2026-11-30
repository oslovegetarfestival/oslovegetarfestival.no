import { useEffect, useRef, useState } from "react"
import classNames from "classnames"

import { Section } from "components/Layout"

import styles from "./BackgroundVideo.module.scss"

const VIDEO_ID = "rUthsu7i7v8"
const PLAYER_ORIGIN = "https://www.youtube-nocookie.com"

// Note: Autoplay will only work if video is by default set to mute
// Note: Loop only works if we've defined a playlist
const PLAYER_URL = `${PLAYER_ORIGIN}/embed/${VIDEO_ID}?rel=0&autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&disablekb=1&playsinline=1&enablejsapi=1`

// YouTube shows its title and logo for 3-4 seconds when the video starts.
// The poster covers this, and is a frame from around this point in the video.
const POSTER_DELAY = 4000

const PLAYING = 1
const BUFFERING = 3

export const BackgroundVideo = () => {
  const wrapRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [isStarted, setIsStarted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPosterHidden, setIsPosterHidden] = useState(false)

  // The YouTube player is heavy, so wait until the video is visible.
  // Don't start it automatically for users who prefer reduced motion.
  useEffect(() => {
    if (!wrapRef.current) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsStarted(true)
        observer.disconnect()
      },
      { threshold: 0.15 },
    )
    observer.observe(wrapRef.current)

    return () => observer.disconnect()
  }, [])

  // Talk directly to the player, to avoid YouTube's API script (it sets cookies)
  const sendToPlayer = (message: Record<string, unknown>) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify(message),
      PLAYER_ORIGIN,
    )
  }

  // Keep track of whether the video is actually playing
  useEffect(() => {
    const handleMessage = ({ origin, source, data }: MessageEvent) => {
      if (origin !== PLAYER_ORIGIN) return
      if (source !== iframeRef.current?.contentWindow) return

      try {
        const playerState = JSON.parse(data)?.info?.playerState
        if (playerState === undefined || playerState === BUFFERING) return
        setIsPlaying(playerState === PLAYING)
      } catch {
        // Ignore messages that aren't JSON
      }
    }

    window.addEventListener("message", handleMessage)
    return () => window.removeEventListener("message", handleMessage)
  }, [])

  useEffect(() => {
    if (!isPlaying) return

    const timer = setTimeout(() => setIsPosterHidden(true), POSTER_DELAY)
    return () => clearTimeout(timer)
  }, [isPlaying])

  const handleClick = () => {
    if (!isStarted) {
      setIsStarted(true)
      return
    }

    sendToPlayer({
      event: "command",
      func: isPlaying ? "pauseVideo" : "playVideo",
      args: [],
    })
  }

  return (
    <Section width="large" noPadding="sides">
      <div className={styles.player} ref={wrapRef}>
        {isStarted && (
          // Inert, so the only control is our own button
          <iframe
            className={styles.iframe}
            src={PLAYER_URL}
            title="Video fra Oslo Vegetarfestival"
            allow="encrypted-media"
            inert
            ref={iframeRef}
            onLoad={() => sendToPlayer({ event: "listening", id: VIDEO_ID })}
          ></iframe>
        )}

        <img
          className={classNames(
            styles.poster,
            isPosterHidden && styles["poster-isHidden"],
          )}
          src="/frontpage-video-poster.webp"
          alt="Cupcakes pyntet med bær og blomster på Oslo Vegetarfestival"
          width="1280"
          height="720"
          loading="lazy"
        />

        <button
          type="button"
          className={styles.button}
          onClick={handleClick}
          aria-label={isPlaying ? "Sett video på pause" : "Spill av video"}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {isPlaying ? (
              <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
            ) : (
              <path d="M8 5v14l11-7z" />
            )}
          </svg>
        </button>
      </div>
    </Section>
  )
}
