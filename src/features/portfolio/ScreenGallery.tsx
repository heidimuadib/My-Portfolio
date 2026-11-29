import { useEffect, useRef, useState, type TouchEvent } from 'react'
import { CaretLeft, CaretRight, X } from '@phosphor-icons/react'
import type { Project } from '@/content/portfolio'

type Screen = NonNullable<Project['screens']>[number]

/** A row of app screens; clicking one opens it large, with previous / next, arrow keys and swipe. */
export function ScreenGallery({ title, screens }: { title: string; screens: Screen[] }) {
  const modal = useRef<HTMLDialogElement>(null)
  const swipeStart = useRef<number | null>(null)
  const [open, setOpen] = useState<number | null>(null)
  // dir drives the slide-in direction of the next image (1 = from the right, -1 = from the left).
  const [dir, setDir] = useState(0)

  useEffect(() => {
    if (open !== null && !modal.current?.open) modal.current?.showModal()
  }, [open])

  const go = (step: number) => {
    setDir(step)
    setOpen((i) => (i === null ? i : (i + step + screens.length) % screens.length))
  }

  const onTouchEnd = (e: TouchEvent) => {
    if (swipeStart.current === null) return
    const dx = (e.changedTouches[0]?.clientX ?? swipeStart.current) - swipeStart.current
    swipeStart.current = null
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
  }

  const current = open === null ? null : screens[open]

  return (
    <>
      <ul className="case-screens" aria-label={`${title} app screens`}>
        {screens.map((s, i) => (
          <li key={s.src}>
            <button type="button" className="case-screen-button" aria-label={`Open ${s.alt}`}
              onClick={() => { setDir(0); setOpen(i) }}>
              <img src={s.src} alt={s.alt} width="720" height="1612" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <dialog ref={modal} className="screen-lightbox" aria-label={`${title} screens`}
          onCancel={(e) => e.stopPropagation()}
          onClose={() => setOpen(null)}
          onClick={(e) => { if (e.target === e.currentTarget) modal.current?.close() }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(1)
            if (e.key === 'ArrowLeft') go(-1)
          }}
          onTouchStart={(e) => { swipeStart.current = e.touches[0]?.clientX ?? null }}
          onTouchEnd={onTouchEnd}>
          <button type="button" className="lightbox-close" aria-label="Close" onClick={() => modal.current?.close()} autoFocus>
            <X size={22} />
          </button>
          <button type="button" className="lightbox-nav is-prev" aria-label="Previous screen" onClick={() => go(-1)}>
            <CaretLeft size={24} weight="bold" />
          </button>
          <figure className="lightbox-figure">
            {/* key restarts the animation on every switch */}
            <img key={current.src} src={current.src} alt={current.alt} width="720" height="1612"
              className="lightbox-image" data-dir={dir > 0 ? 'next' : dir < 0 ? 'prev' : 'open'} />
            <figcaption>
              {current.alt.replace(`${title} `, '').replace(/ screen$/, '')} <span>{open! + 1} / {screens.length}</span>
            </figcaption>
          </figure>
          <button type="button" className="lightbox-nav is-next" aria-label="Next screen" onClick={() => go(1)}>
            <CaretRight size={24} weight="bold" />
          </button>
        </dialog>
      )}
    </>
  )
}
