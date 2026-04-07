import {
  Children,
  forwardRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

function useResponsiveValue(baseValue, mobileValue) {
  const [value, setValue] = useState(baseValue)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined
    }

    const handleResize = () => {
      setValue(window.innerWidth < 768 ? mobileValue : baseValue)
    }

    handleResize()

    let timeoutId
    const debouncedResize = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(handleResize, 100)
    }

    window.addEventListener('resize', debouncedResize)

    return () => {
      window.removeEventListener('resize', debouncedResize)
      clearTimeout(timeoutId)
    }
  }, [baseValue, mobileValue])

  return value
}

const RadialScrollGallery = forwardRef(function RadialScrollGallery(
  {
    children,
    scrollDuration = 2200,
    visiblePercentage = 50,
    baseRadius = 470,
    mobileRadius = 250,
    className = '',
    startTrigger = 'center center',
    onItemSelect,
    direction = 'ltr',
    disabled = false,
    ...rest
  },
  ref
) {
  const pinRef = useRef(null)
  const containerRef = useRef(null)
  const childRef = useRef(null)
  const itemRefs = useRef([])
  const activeIndexRef = useRef(0)

  const mergedRef = useCallback(
    (node) => {
      pinRef.current = node

      if (typeof ref === 'function') {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    },
    [ref]
  )

  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [childSize, setChildSize] = useState(null)

  const currentSpread = useResponsiveValue(baseRadius, mobileRadius)
  const isMobileLayout = currentSpread === mobileRadius
  const normalizedVisibility = useMemo(
    () => Math.max(0.35, Math.min(1, visiblePercentage / 100)),
    [visiblePercentage]
  )
  const displayIndex = hoveredIndex ?? activeIndex

  const childrenNodes = useMemo(
    () => Children.toArray(children?.(displayIndex) || []),
    [children, displayIndex]
  )
  const childrenCount = childrenNodes.length

  useEffect(() => {
    if (!childRef.current || typeof ResizeObserver === 'undefined') {
      return undefined
    }

    const observer = new ResizeObserver((entries) => {
      const firstEntry = entries[0]

      if (!firstEntry) {
        return
      }

      setChildSize({
        w: firstEntry.contentRect.width,
        h: firstEntry.contentRect.height,
      })

      ScrollTrigger.refresh()
    })

    observer.observe(childRef.current)

    return () => observer.disconnect()
  }, [childrenCount])

  useLayoutEffect(() => {
    if (!pinRef.current || !containerRef.current || childrenCount === 0) {
      return undefined
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const section = pinRef.current
    const stageItems = itemRefs.current.filter(Boolean)
    const directionFactor = direction === 'rtl' ? -1 : 1

    const updateStageLayout = (progress) => {
      const currentFloat = progress * Math.max(childrenCount - 1, 0)
      const viewportIsMobile = window.innerWidth < 768
      const horizontalStep = childSize
        ? Math.max(
            childSize.w * (viewportIsMobile ? 0.78 : 0.92),
            currentSpread * (viewportIsMobile ? 0.72 : 0.44)
          )
        : currentSpread * (viewportIsMobile ? 0.78 : 0.5)
      const verticalStep = childSize
        ? Math.max(childSize.h * (1 - normalizedVisibility) * 0.16 + 18, 18)
        : viewportIsMobile
          ? 22
          : 28

      stageItems.forEach((item, index) => {
        const rawOffset = (index - currentFloat) * directionFactor
        const distance = Math.abs(rawOffset)
        const x = rawOffset * horizontalStep
        const y = Math.min(distance * verticalStep, verticalStep * 2.6)
        const scale = Math.max(viewportIsMobile ? 0.76 : 0.8, 1 - distance * 0.12)
        const opacity = Math.max(0.26, 1 - distance * 0.24)

        gsap.set(item, {
          xPercent: -50,
          yPercent: -50,
          x,
          y,
          scale,
          opacity,
          zIndex: 120 - Math.round(distance * 20),
        })
      })

      const nextActiveIndex = Math.round(currentFloat)

      if (nextActiveIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextActiveIndex
        setActiveIndex(nextActiveIndex)
      }
    }

    const context = gsap.context(() => {
      gsap.set(stageItems, { transformOrigin: '50% 50%' })
      updateStageLayout(0)

      if (mediaQuery.matches) {
        gsap.set(stageItems, { autoAlpha: 1 })
        return
      }

      gsap.fromTo(
        stageItems,
        { autoAlpha: 0, y: 50 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      ScrollTrigger.create({
        trigger: section,
        pin: true,
        start: startTrigger,
        end: `+=${scrollDuration}`,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          updateStageLayout(self.progress)
        },
        onRefresh: (self) => {
          updateStageLayout(self.progress)
        },
      })
    }, pinRef)

    ScrollTrigger.refresh()

    return () => context.revert()
  }, [childSize, childrenCount, currentSpread, direction, normalizedVisibility, scrollDuration, startTrigger])

  if (childrenCount === 0) {
    return null
  }

  const stageHeight = childSize
    ? childSize.h + (isMobileLayout ? 120 : 180)
    : isMobileLayout
      ? 420
      : 520

  return (
    <div
      ref={mergedRef}
      className={`relative flex min-h-[92svh] w-full items-center justify-center overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.03] shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl ${className}`}
      {...rest}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -right-16 top-12 h-56 w-56 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-px w-[min(84%,980px)] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-white/12 to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-[22rem] w-[min(92%,1100px)] -translate-x-1/2 -translate-y-1/2 rounded-[34px] border border-white/6 bg-gradient-to-b from-white/[0.03] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      <div className="relative w-full overflow-hidden px-4 md:px-10" style={{ height: `${stageHeight}px` }}>
        <ul
          ref={containerRef}
          className={[
            'relative mx-auto h-full w-full max-w-[1140px] list-none p-0 transition-opacity duration-500 ease-out',
            disabled ? 'pointer-events-none opacity-50 grayscale' : 'opacity-100',
          ].join(' ')}
          dir={direction}
        >
          {childrenNodes.map((child, index) => {
            const isHovered = hoveredIndex === index
            const isAnyHovered = hoveredIndex !== null

            return (
              <li
                key={index}
                ref={(node) => {
                  itemRefs.current[index] = node
                  if (index === 0) {
                    childRef.current = node
                  }
                }}
                className="absolute top-1/2 left-1/2"
              >
                <div
                  role="button"
                  tabIndex={disabled ? -1 : 0}
                  onClick={() => !disabled && onItemSelect?.(index)}
                  onKeyDown={(event) => {
                    if (disabled) {
                      return
                    }

                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      onItemSelect?.(index)
                    }
                  }}
                  onMouseEnter={() => !disabled && setHoveredIndex(index)}
                  onMouseLeave={() => !disabled && setHoveredIndex(null)}
                  onFocus={() => !disabled && setHoveredIndex(index)}
                  onBlur={() => !disabled && setHoveredIndex(null)}
                  className={[
                    'block cursor-pointer rounded-[30px] text-left outline-none transition-all duration-500 ease-out will-change-transform',
                    'focus-visible:ring-2 focus-visible:ring-orange-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950',
                    isHovered ? 'scale-[1.03] -translate-y-2' : 'scale-100',
                    isAnyHovered && !isHovered ? 'opacity-55' : 'opacity-100',
                  ].join(' ')}
                >
                  {child}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
})

export { RadialScrollGallery }
