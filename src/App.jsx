import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import confetti from 'canvas-confetti'
import CustomCursor from './components/CustomCursor'
import FloatingParticles from './components/FloatingParticles'
import CinematicIntro from './components/CinematicIntro'
import Navbar from './components/Navbar'
import MusicPlayer from './components/MusicPlayer'
import HeroSection from './components/HeroSection'
import BirthdayReveal3D from './components/BirthdayReveal3D'
import LittleAnnieGallery from './components/LittleAnnieGallery'
import MemoriesSection from './components/MemoriesSection'
import DigitalLetter from './components/DigitalLetter'
import SurprisesSection from './components/SurprisesSection'
import CatFinaleSection from './components/CatFinaleSection'
import { NAV_ITEMS } from './data/annieContent'

export default function App() {
  const [entered, setEntered] = useState(false)
  const [introVisible, setIntroVisible] = useState(true)
  const [activeSection, setActiveSection] = useState('home')

  // Audio state — strictly never autoplays prior to user interaction
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.55)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume
      audioRef.current.muted = muted
    }
  }, [volume, muted])

  // Lock body scroll while intro curtain is active
  useEffect(() => {
    document.body.style.overflow = introVisible ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [introVisible])

  // Track active section in viewport for luxury navbar indicator
  useEffect(() => {
    if (!entered) return
    const sectionIds = NAV_ITEMS.map((item) => item.id)
    const observers = []

    const handleIntersect = (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      }
    }

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-35% 0px -45% 0px',
      threshold: 0.05,
    })

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
        observers.push(el)
      }
    }

    return () => {
      for (const el of observers) observer.unobserve(el)
      observer.disconnect()
    }
  }, [entered])

  const startMusic = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      audio.volume = muted ? 0 : volume
      await audio.play()
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
    }
  }, [muted, volume])

  const handleEnterExperience = useCallback(() => {
    setEntered(true)
    startMusic()

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reducedMotion) {
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.62 },
        colors: ['#D6B77B', '#F2EBDD', '#EAD6AE'],
      })
    }

    window.setTimeout(() => {
      setIntroVisible(false)
    }, 880)
  }, [startMusic])

  const handleTogglePlay = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
    }
  }, [isPlaying])

  const handleVolumeChange = useCallback((nextVolume) => {
    setVolume(nextVolume)
    if (nextVolume > 0 && muted) {
      setMuted(false)
    }
  }, [muted])

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => !prev)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#111111] text-[#F2EBDD]">
        <CustomCursor />

        {/* Subtle analog film grain */}
        <div aria-hidden="true" className="film-grain fixed inset-0 z-30" />

        {/* Subtle ambient particles throughout dark sections */}
        {entered && (
          <FloatingParticles
            count={28}
            className="pointer-events-none fixed inset-0 z-20 opacity-55"
          />
        )}

        {/* Replaceable soft dreamy instrumental track */}
        <audio
          ref={audioRef}
          src="/audio/birthday-music.mp3"
          loop
          preload="metadata"
        />

        <CinematicIntro visible={introVisible} onEnter={handleEnterExperience} />

        {entered && (
          <>
            <Navbar activeSection={activeSection} />
            <MusicPlayer
              isPlaying={isPlaying}
              volume={volume}
              muted={muted}
              onTogglePlay={handleTogglePlay}
              onVolumeChange={handleVolumeChange}
              onToggleMute={handleToggleMute}
            />
          </>
        )}

        <main>
          <HeroSection entered={entered} />
          <BirthdayReveal3D />
          <LittleAnnieGallery />
          <MemoriesSection />
          <DigitalLetter />
          <SurprisesSection />
        </main>

        <CatFinaleSection />
      </div>
    </MotionConfig>
  )
}
