"use client"

import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { cn } from '@/lib/utils'
import { ArrowRight, FileText } from 'lucide-react'
import { Button, LiquidButton } from '@/components/ui/button'

interface ArtificialHeroProps {
  className?: string
  title?: string
  subtitle?: string
  description?: string
}

export function ArtificialHero({
  className,
  title = "Artificial Intelligence",
  subtitle = "The Future is Now",
  description = "Experience the power of AI-driven solutions that transform the way we work and live."
}: ArtificialHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const descriptionRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const titleEl = titleRef.current
    const subtitleEl = subtitleRef.current
    const descriptionEl = descriptionRef.current
    const ctaEl = ctaRef.current
    const particlesEl = particlesRef.current

    if (!container || !titleEl || !subtitleEl || !descriptionEl || !ctaEl || !particlesEl) return

    // Initial state
    gsap.set([titleEl, subtitleEl, descriptionEl, ctaEl], {
      opacity: 0,
      y: 50
    })

    // Animation timeline
    const tl = gsap.timeline()
    
    tl.to(titleEl, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out"
    })
    .to(subtitleEl, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.5")
    .to(descriptionEl, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.3")
    .to(ctaEl, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.2")

    // Floating particles animation
    const particles = particlesEl.children
    Array.from(particles).forEach((particle, index) => {
      gsap.to(particle, {
        y: "random(-20, 20)",
        x: "random(-10, 10)",
        rotation: "random(-180, 180)",
        duration: "random(2, 4)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 0.1
      })
    })

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <div 
      ref={containerRef}
      className={cn(
        "relative min-h-screen flex items-center justify-center overflow-hidden",
        className
      )}
    >
      {/* Animated background particles */}
      <div 
        ref={particlesRef}
        className="absolute inset-0 pointer-events-none"
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-red-500 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <p 
          ref={subtitleRef}
          className="text-red-500 text-sm md:text-base font-medium mb-4 tracking-wider uppercase"
        >
          {subtitle}
        </p>
        
        <h1 
          ref={titleRef}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
        >
          {title}
        </h1>
        
        <p 
          ref={descriptionRef}
          className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-8"
        >
          {description}
        </p>

        {/* CTAs */}
        <div 
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {/* CTA Principal com efeito glassmorphism */}
          <LiquidButton 
            variant="glass" 
            size="xxl"
            className="px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-500/30"
          >
            Peça um diagnóstico gratuito
            <ArrowRight size={20} />
          </LiquidButton>
          
          <Button 
            variant="glass"
            size="lg"
            asChild
            className="px-6 py-4 rounded-lg font-medium transition-all duration-300"
          >
            <a href="#cases" className="flex items-center gap-2">
              <FileText size={18} />
              Conheça nossos cases
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ArtificialHero