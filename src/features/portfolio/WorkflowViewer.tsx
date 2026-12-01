import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { CaretLeft, CaretRight, Minus, Plus } from '@phosphor-icons/react'
import type { Project } from '@/content/portfolio'

const scales = [100, 150, 200, 300, 400, 600, 800]

/** An image, or (when `text` is set) a plain-text tab shown in the same viewer. */
type Diagram = NonNullable<Project['workflowDiagram']> & { text?: string }

/** Previous / next controls, shown when a case study has several diagrams. */
type Stepper = { title: string; onStep: (step: number) => void }

/** Several diagrams in one viewer, plus an optional raw prompt tab; switching keeps full screen open. */
export function WorkflowSet({ items, prompt }: { items: NonNullable<Project['diagramSet']>; prompt?: string }) {
  const [index, setIndex] = useState(0)
  const tabs: (Diagram & { label: string })[] = prompt
    ? [...items, { label: 'Raw prompt', src: 'raw-prompt', width: 0, height: 0, alt: '', text: prompt }]
    : items
  const item = tabs[index] ?? tabs[0]
  if (!item) return null
  const onStep = (step: number) => setIndex((i) => (i + step + tabs.length) % tabs.length)

  return (
    <>
      <div className="diagram-picker" role="group" aria-label="Choose a workflow">
        {tabs.map((d, i) => (
          <button key={d.src} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{d.label}</button>
        ))}
      </div>
      <WorkflowViewer diagram={item} stepper={{ title: `${item.label} · ${index + 1} / ${tabs.length}`, onStep }} />
    </>
  )
}

export function WorkflowViewer({ diagram, stepper }: { diagram: Diagram; stepper?: Stepper }) {
  const modal = useRef<HTMLDialogElement>(null)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    if (expanded) modal.current?.showModal()
  }, [expanded])

  return (
    <>
      {/* The case-study pane is an overview (half the file's size at most); full screen is for reading the steps. */}
      <DiagramPane diagram={diagram} stepper={stepper} fileScale={0.5} action="Full screen" onAction={() => setExpanded(true)} />
      {expanded && (
        <dialog ref={modal} className="workflow-modal" aria-label="Full-screen workflow diagram"
          onCancel={event => event.stopPropagation()} onClose={() => setExpanded(false)}>
          <DiagramPane diagram={diagram} stepper={stepper} fileScale={1} action="Exit full screen" onAction={() => modal.current?.close()} />
        </dialog>
      )}
    </>
  )
}

function DiagramPane({ diagram, stepper, fileScale, action, onAction }: { diagram: Diagram; stepper?: Stepper; fileScale: number; action: string; onAction: () => void }) {
  const [level, setLevel] = useState(0)
  const [shownSrc, setShownSrc] = useState(diagram.src)
  const viewport = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLImageElement>(null)
  // A different diagram starts at fit width, from the top.
  if (shownSrc !== diagram.src) {
    setShownSrc(diagram.src)
    setLevel(0)
  }
  useEffect(() => { viewport.current?.scrollTo(0, 0) }, [diagram.src])
  const scale = scales[level] ?? 100
  // 100% fits the pane but never exceeds fileScale × the file's own width, so flat (raster) diagrams aren't stretched blurry.
  const width = `min(${scale}%, ${(scale / 100) * fileScale * diagram.width}px)`

  function zoom(next: number) {
    const pane = viewport.current
    const img = image.current
    const nextScale = scales[next]
    if (!pane || !img || !nextScale) return
    const ratio = nextScale / scale
    // Narrow diagrams sit centred, so measure the image's left edge inside the scroll area.
    const imageLeft = () => img.getBoundingClientRect().left - pane.getBoundingClientRect().left - pane.clientLeft + pane.scrollLeft
    const x = pane.scrollLeft + pane.clientWidth / 2 - imageLeft()
    const y = pane.scrollTop + pane.clientHeight / 2
    const atTop = pane.scrollTop === 0
    flushSync(() => setLevel(next))
    pane.scrollLeft = imageLeft() + x * ratio - pane.clientWidth / 2
    pane.scrollTop = atTop ? 0 : y * ratio - pane.clientHeight / 2
  }

  return (
    <section className="workflow-viewer" aria-label="Workflow diagram">
      <div className="workflow-toolbar">
        {stepper ? (
          <div className="workflow-stepper">
            <button type="button" className="icon-button" aria-label="Previous workflow" onClick={() => stepper.onStep(-1)}><CaretLeft /></button>
            <h3 aria-live="polite">{stepper.title}</h3>
            <button type="button" className="icon-button" aria-label="Next workflow" onClick={() => stepper.onStep(1)}><CaretRight /></button>
          </div>
        ) : <h3>Workflow diagram</h3>}
        <button type="button" className="button button-secondary workflow-expand" onClick={onAction}>{action}</button>
        {diagram.text === undefined && (
          <div className="workflow-zoom" role="group" aria-label="Diagram zoom">
            <button type="button" className="icon-button" aria-label="Zoom out" disabled={level === 0} onClick={() => zoom(level - 1)}><Minus /></button>
            <output aria-label="Diagram scale">{scales[level]}%</output>
            <button type="button" className="icon-button" aria-label="Zoom in" disabled={level === scales.length - 1} onClick={() => zoom(level + 1)}><Plus /></button>
            <button type="button" className="button button-secondary" disabled={level === 0} onClick={() => zoom(0)}>Fit width</button>
          </div>
        )}
      </div>
      <div ref={viewport} className={diagram.text === undefined ? 'workflow-scroll' : 'workflow-scroll workflow-prompt'} role="region" aria-label={diagram.text === undefined ? 'Scrollable workflow diagram' : 'Scrollable raw prompt'} tabIndex={0}>
        {diagram.text === undefined
          ? <img key={diagram.src} className={stepper ? 'workflow-fade' : undefined} ref={image} src={diagram.src} width={diagram.width} height={diagram.height} alt={diagram.alt} style={{ width }} />
          : <pre className="workflow-fade">{diagram.text}</pre>}
      </div>
    </section>
  )
}
