// components/HeroSlider.tsx
'use client';
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showFloatingButton, setShowFloatingButton] = useState(false);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const slides = [
    {
      id: 1,
      image: "/image1.webp",
      title: "Personality in every piece",
      description: "Furniture that brings character and charm into your home.",
      ctaText: "Shop Now",
      ctaLink: "/shop"
    },
    {
      id: 2,
      image: "/image1.webp",
      title: "Timeless Elegance",
      description: "Discover furniture that tells your story.",
      ctaText: "Shop Now",
      ctaLink: "/shop"
    },
    {
      id: 3,
      image: "/image1.webp",
      title: "Crafted for Comfort",
      description: "Where style meets sustainability.",
      ctaText: "Shop Now",
      ctaLink: "/shop"
    }
  ];

  // Progress bar animation
  useEffect(() => {
    startProgressBar();
    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [currentSlide]);

  const startProgressBar = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 50); // 5 seconds total (100 * 50ms = 5000ms)
    
    progressIntervalRef.current = interval;
  };

  // Auto slide when progress completes
  useEffect(() => {
    if (progress === 100) {
      nextSlide();
    }
  }, [progress]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePosition({ x, y });
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setProgress(0);
    startProgressBar();
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
    startProgressBar();
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setProgress(0);
    startProgressBar();
  };

  return (
    <div 
      ref={containerRef}
      style={{
        position: 'relative',
        height: '100vh',
        width: '100%',
        overflow: 'hidden',
        backgroundColor: '#111827'
      }}
      onMouseEnter={() => setShowFloatingButton(true)}
      onMouseLeave={() => setShowFloatingButton(false)}
      onMouseMove={handleMouseMove}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          style={{
            position: 'absolute',
            inset: 0,
            transition: 'opacity 1s ease-in-out',
            opacity: index === currentSlide ? 1 : 0,
            zIndex: index === currentSlide ? 10 : 0
          }}
        >
          {/* Background Image */}
          <div style={{ position: 'relative', height: '100%', width: '100%' }}>
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
            />
            {/* Dark Overlay */}
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.35)'
            }} />
          </div>

          {/* Content */}
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            zIndex: 20,
            pointerEvents: 'none'
          }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
              <h1 style={{
                fontSize: 'clamp(2rem, 5vw, 4.5rem)',
                fontWeight: 300,
                letterSpacing: '-0.025em',
                color: 'white',
                marginBottom: '1rem'
              }}>
                {slide.title}
              </h1>
              <p style={{
                fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                color: 'rgba(255, 255, 255, 0.9)',
                maxWidth: '42rem',
                margin: '0 auto'
              }}>
                {slide.description}
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* Dots Indicator */}
      <div style={{
        position: 'absolute',
        bottom: '4rem',
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        gap: '12px',
        zIndex: 30
      }}>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            style={{
              transition: 'all 0.3s',
              borderRadius: '50%',
              cursor: 'pointer',
              border: 'none',
              width: index === currentSlide ? '10px' : '8px',
              height: index === currentSlide ? '10px' : '8px',
              backgroundColor: index === currentSlide ? 'white' : 'rgba(255, 255, 255, 0.5)',
            }}
          />
        ))}
      </div>

      {/* Black Progress Line - Below Dots */}
      <div style={{
        position: 'absolute',
        bottom: '3rem',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '300px',
        height: '3px',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        borderRadius: '3px',
        overflow: 'hidden',
        zIndex: 30,
        boxShadow: '0 0 5px rgba(255,255,255,0.3)'
      }}>
        <div style={{
          width: `${progress}%`,
          height: '100%',
          backgroundColor: '#000000',
          transition: 'width 0.05s linear',
          borderRadius: '3px'
        }} />
      </div>

      {/* Each piece is thoughtfully designed... text */}
      <div style={{
        position: 'absolute',
        bottom: '1.5rem',
        left: 0,
        right: 0,
        textAlign: 'center',
        zIndex: 30
      }}>
        <p style={{
          fontSize: '12px',
          color: 'rgba(255, 255, 255, 0.6)',
          letterSpacing: '1px',
          textTransform: 'uppercase'
        }}>
          Each piece is thoughtfully designed to reflect your personal style and taste.
        </p>
      </div>

      {/* Floating Shop Now Button - Follows Cursor */}
      {showFloatingButton && (
        <div
          style={{
            position: 'absolute',
            left: mousePosition.x - 60,
            top: mousePosition.y - 20,
            zIndex: 50,
            transition: 'left 0.08s linear, top 0.08s linear',
            pointerEvents: 'none'
          }}
        >
          <Link href={slides[currentSlide].ctaLink}>
            <button
              style={{
                padding: '8px 20px',
                backgroundColor: 'white',
                color: '#111827',
                borderRadius: '40px',
                fontWeight: 600,
                fontSize: '14px',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
                whiteSpace: 'nowrap',
                transition: 'transform 0.2s ease',
                pointerEvents: 'auto'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              ✨ Shop Now
            </button>
          </Link>
        </div>
      )}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        style={{
          position: 'absolute',
          left: '1rem',
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(4px)',
          color: 'white',
          padding: '12px',
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.3s',
          zIndex: 30
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.4)';
          e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
          e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
        }}
      >
        <ChevronLeft style={{ width: '24px', height: '24px' }} />
      </button>
      <button
        onClick={nextSlide}
        style={{
          position: 'absolute',
          right: '1rem',
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(4px)',
          color: 'white',
          padding: '12px',
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          transition: 'all 0.3s',
          zIndex: 30
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.4)';
          e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
          e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
        }}
      >
        <ChevronRight style={{ width: '24px', height: '24px' }} />
      </button>
    </div>
  );
};

export default HeroSlider;