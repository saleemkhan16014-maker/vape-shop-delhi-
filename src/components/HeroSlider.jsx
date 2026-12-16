"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const BANNERS = [
  {
    id: "banner-1",
    desktopSrc: "/banner/vape-shop-delhi-original-vapes-banner.webp",
    mobileSrc: "/banner/vape-shop-delhi-mobile-hero-banner.webp",
    alt: "Vape Shop Delhi - 100% Original Disposable Vapes and Pod Systems with Express Same-Day Delivery in Delhi NCR",
    href: "#collections",
  },
  {
    id: "banner-2",
    desktopSrc: "/banner/vape-shop-delhi-same-day-delivery-banner.webp",
    mobileSrc: "/banner/vape-shop-delhi-pod-delivery-mobile-banner.webp",
    alt: "Best Online Vape Store in Delhi - Authentic Nicotine Salts, Refillable Pods and Doorstep Delivery Across Delhi",
    href: "/vapes",
  },
];

// Extended track: [lastClone, ...BANNERS, firstClone] for seamless infinite loop
const SLIDES = [
  { ...BANNERS[BANNERS.length - 1], key: "clone-last", isClone: true },
  ...BANNERS.map((b) => ({ ...b, key: b.id, isClone: false })),
  { ...BANNERS[0], key: "clone-first", isClone: true },
];

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const isAnimatingRef = useRef(false);

  const totalReal = BANNERS.length;

  const goToNext = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const goToPrev = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, []);

  const goToSlide = (realIndex) => {
    if (isAnimatingRef.current) return;
    setIsTransitioning(true);
    setCurrentIndex(realIndex + 1);
  };

  const handleTransitionEnd = () => {
    isAnimatingRef.current = false;
    if (currentIndex === SLIDES.length - 1) {
      setIsTransitioning(false);
      setCurrentIndex(1);
    } else if (currentIndex === 0) {
      setIsTransitioning(false);
      setCurrentIndex(totalReal);
    }
  };

  // Re-enable transition on the next frame after an instant clone snap
  useEffect(() => {
    if (!isTransitioning) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isTransitioning]);

  // Auto-slide every 4.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      goToNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, goToNext]);

  // Active dot index (0 or 1)
  const activeDot =
    currentIndex === 0
      ? totalReal - 1
      : currentIndex === SLIDES.length - 1
      ? 0
      : currentIndex - 1;

  return (
    <section
      aria-label="Vape Shop Delhi Featured Hero Banners"
      className="section-spacing bg-white"
    >
      <div className="site-container">
        <div
          className="group relative w-full overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-50 shadow-sm"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Promotional vape banners"
        >
          {/* Slider Track */}
          <div
            onTransitionEnd={handleTransitionEnd}
            className={`flex w-full ${
              isTransitioning
                ? "transition-transform duration-700 ease-in-out"
                : "transition-none"
            }`}
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {SLIDES.map((slide, idx) => {
              const isPriority = idx === 1;
              const imgAlt = slide.isClone ? "" : slide.alt;
              return (
                <Link
                  key={slide.key}
                  href={slide.href}
                  aria-hidden={slide.isClone ? "true" : undefined}
                  className="relative block w-full shrink-0 focus:outline-none"
                  tabIndex={!slide.isClone && idx === currentIndex ? 0 : -1}
                >
                  {/* Desktop Banner (md and above) */}
                  <div className="hidden md:block w-full">
                    <Image
                      src={slide.desktopSrc}
                      alt={imgAlt}
                      width={1600}
                      height={600}
                      priority={isPriority}
                      loading={isPriority ? "eager" : "lazy"}
                      sizes="(max-width: 1280px) 100vw, 1280px"
                      className="h-auto w-full object-cover"
                    />
                  </div>

                  {/* Mobile Banner (below md) */}
                  <div className="block md:hidden w-full">
                    <Image
                      src={slide.mobileSrc}
                      alt={imgAlt}
                      width={800}
                      height={900}
                      priority={isPriority}
                      loading={isPriority ? "eager" : "lazy"}
                      sizes="100vw"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous banner"
            className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/90 text-[#001c5c] shadow-md border border-slate-200 backdrop-blur-xs transition-all hover:bg-[#001c5c] hover:text-white hover:border-[#001c5c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c20117] cursor-pointer"
          >
            <FiChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next banner"
            className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/90 text-[#001c5c] shadow-md border border-slate-200 backdrop-blur-xs transition-all hover:bg-[#001c5c] hover:text-white hover:border-[#001c5c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c20117] cursor-pointer"
          >
            <FiChevronRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </button>

          {/* Pagination Dots */}
          <div
            className="absolute bottom-2.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 rounded-full bg-white/90 px-2.5 py-1 sm:px-3 sm:py-1.5 shadow-xs border border-slate-200/80 backdrop-blur-xs"
            role="tablist"
            aria-label="Select banner slide"
          >
            {BANNERS.map((banner, idx) => {
              const isActive = activeDot === idx;
              return (
                <button
                  key={banner.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show banner ${idx + 1}`}
                  onClick={() => goToSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "w-7 bg-[#c20117]"
                      : "w-2.5 bg-[#001c5c]/30 hover:bg-[#001c5c]/60"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
