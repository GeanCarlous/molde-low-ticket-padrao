import { useEffect, useRef, useState } from 'react'
import { Check, Minus, Plus, ShieldCheck, X } from 'lucide-react'
import { pageContent, type LegalDocKey, type MediaItem } from './config/content'
import { links } from './config/links'
import { seo } from './config/seo'
import { theme } from './config/theme'
import { withAttributionParams } from './utils/attribution'

type CheckoutSelection = {
  planName: string
  price: string
  items: string[]
}

function HighlightText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={index} className="kw">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  )
}

const renderMedia = (item: MediaItem, priority = false) =>
  item.src ? (
    <img
      src={item.src}
      srcSet={item.srcSet}
      sizes={item.sizes}
      alt={item.alt}
      width={item.width ?? 1200}
      height={
        item.height ??
        (item.ratio === '3:2'
          ? 800
          : item.ratio === '3:4'
            ? 1600
            : item.ratio === '2:3'
              ? 1800
              : 1200)
      }
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
    />
  ) : (
    <div className="placeholder" role="img" aria-label={item.alt}>
      <span>{item.label}</span>
      <small>
        {item.ratio === '3:2'
          ? '1200 × 800'
          : item.ratio === '3:4'
            ? '1200 × 1600'
            : item.ratio === '2:3'
              ? '1200 × 1800'
              : '1200 × 1200'}{' '}
        · {item.ratio}
      </small>
    </div>
  )

function Button({
  children,
  onClick,
  href,
  kind = 'primary',
}: {
  children: React.ReactNode
  onClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void
  href?: string
  kind?: 'primary' | 'secondary'
}) {
  const className = `button button-${kind}`
  return href ? (
    <a className={className} href={href} onClick={onClick}>
      {children}
    </a>
  ) : (
    <button className={className} type="button" onClick={onClick} disabled={!onClick}>
      {children}
    </button>
  )
}

function UrgencyBar() {
  const formatDate = () =>
    new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
    }).format(new Date())

  const [localDate, setLocalDate] = useState(formatDate)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const scheduleNextDay = () => {
      const now = new Date()
      const nextDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      timer = setTimeout(() => {
        setLocalDate(formatDate())
        scheduleNextDay()
      }, nextDay.getTime() - now.getTime() + 100)
    }
    scheduleNextDay()
    return () => clearTimeout(timer)
  }, [])

  if (!pageContent.urgencyBar.enabled) return null
  return (
    <div className="urgency">
      {pageContent.urgencyBar.text} {localDate}
    </div>
  )
}

function Price({
  previousPrice,
  installmentCount,
  installmentValue,
  cashValue,
}: {
  previousPrice: string
  installmentCount: number
  installmentValue: string
  cashValue: string
}) {
  return (
    <div className="price" aria-label="Preço da oferta">
      <span className="price-before">
        <s>De {previousPrice}</s> por apenas
      </span>
      <span className="price-main">
        <strong>{cashValue}</strong>{' '}
        <span className="price-pix-label">no PIX</span>
      </span>
      <span className="price-cash">
        ou <b>{installmentCount}x de {installmentValue}</b>
      </span>
    </div>
  )
}

function Carousel() {
  const items = [...pageContent.results.items, ...pageContent.results.items]

  return (
    <div
      className="carousel-wrap results-wrap"
      aria-label="Depoimentos de estudantes e profissionais"
    >
      <div className="results-track">
        {items.map((item, index) => (
          <article
            className="result-card"
            aria-hidden={index >= pageContent.results.items.length}
            key={`${item.label}-${index}`}
          >
            <img
              src={item.src}
              srcSet={item.srcSet}
              sizes={item.sizes}
              alt={item.alt}
              width={item.width ?? 400}
              height={item.height ?? 711}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </article>
        ))}
      </div>
    </div>
  )
}

function DeliverablesCarousel() {
  const items = [...pageContent.deliverables, ...pageContent.deliverables]

  return (
    <div
      className="carousel-wrap deliverables-wrap"
      aria-label="Prévia dos entregáveis do material"
    >
      <div className="deliverables-track">
        {items.map((item, index) => (
          <article
            className="deliverable-card"
            aria-hidden={index >= pageContent.deliverables.length}
            key={`${item.label}-${index}`}
          >
            {item.src ? (
              <img
                src={item.src}
                srcSet={item.srcSet}
                sizes={item.sizes}
                alt={item.alt}
                width={item.width ?? 400}
                height={item.height ?? 566}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            ) : (
              renderMedia(item)
            )}
          </article>
        ))}
      </div>
    </div>
  )
}

function Modules() {
  const [open, setOpen] = useState<number[]>([0])
  const toggle = (index: number) =>
    setOpen((old) => (old.includes(index) ? old.filter((item) => item !== index) : [...old, index]))

  return (
    <div className="card-grid">
      {pageContent.modules.map((item, index) => {
        const expanded = open.includes(index)
        return (
          <article className="content-card module-card" key={item.eyebrow}>
            <div className="square-media module-media" onClick={() => toggle(index)}>
              {renderMedia(item)}
            </div>
            <span className="card-tag">
              <strong>{item.eyebrow}</strong>
            </span>
            <h3>{item.title}</h3>
            <button
              className="accordion-trigger"
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={expanded}
              aria-controls={`module-${index}`}
            >
              <span>Clique aqui para ver descrição</span>
              {expanded ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
            </button>
            <div className="accordion-panel" id={`module-${index}`} hidden={!expanded}>
              {item.description.split('\n\n').map((paragraph, pIndex) => (
                <p key={pIndex}>
                  <HighlightText text={paragraph} />
                </p>
              ))}
            </div>
          </article>
        )
      })}
    </div>
  )
}

type FeatureItem = string | { label: string; value?: string }

const FeatureList = ({
  items,
  excludedItems,
}: {
  items: readonly FeatureItem[]
  excludedItems?: readonly string[]
}) => (
  <ul className="feature-list">
    {items.map((item) => {
      const label = typeof item === 'string' ? item : item.label
      const value = typeof item === 'string' ? '' : item.value
      return (
        <li key={label}>
          <Check aria-hidden="true" />
          <span>
            {label}
            {value && (
              <>
                {' '}
                <s className="bonus-value">{value}</s>
              </>
            )}
          </span>
        </li>
      )
    })}
    {excludedItems?.map((label) => (
      <li key={label} className="is-excluded">
        <X aria-hidden="true" />
        <span>{label}</span>
      </li>
    ))}
  </ul>
)

function UpgradeModal({
  open,
  onClose,
  onAcceptUpgrade,
  onContinueSimple,
}: {
  open: boolean
  onClose: () => void
  onAcceptUpgrade: () => void
  onContinueSimple: () => void
}) {
  const dialog = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()

    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab' && dialog.current) {
        const focusable = [...dialog.current.querySelectorAll<HTMLElement>('button,a[href]')]
        const first = focusable[0]
        const last = focusable.at(-1)
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }

    document.addEventListener('keydown', keydown)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', keydown)
      previous?.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        className="modal"
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button ref={closeButton} className="close" type="button" onClick={onClose} aria-label="Fechar">
          <X />
        </button>
        <span className="eyebrow">{pageContent.offers.popup.eyebrow}</span>
        <h2 id="modal-title">{pageContent.offers.popup.title}</h2>
        <p>
          <HighlightText text={pageContent.offers.popup.message} />
        </p>
        <FeatureList items={pageContent.offers.popup.items} />
        <Price
          previousPrice={pageContent.offers.popup.previousPrice}
          installmentCount={pageContent.offers.popup.installmentCount}
          installmentValue={pageContent.offers.popup.installmentValue}
          cashValue={pageContent.offers.popup.cashValue}
        />
        {links.checkoutUpgrade ? (
          <Button href={withAttributionParams(links.checkoutUpgrade)}>
            {pageContent.offers.popup.ctaLabel}
          </Button>
        ) : (
          <Button onClick={onAcceptUpgrade}>{pageContent.offers.popup.ctaLabel}</Button>
        )}
        <Button kind="secondary" onClick={onContinueSimple}>
          {pageContent.offers.popup.secondaryLabel}
        </Button>
      </div>
    </div>
  )
}

function CheckoutSummaryModal({
  selection,
  onClose,
}: {
  selection: CheckoutSelection | null
  onClose: () => void
}) {
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!selection) return
    const previous = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [selection, onClose])

  if (!selection) return null

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="modal modal-light" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
        <button ref={closeButton} className="close" type="button" onClick={onClose} aria-label="Fechar">
          <X />
        </button>
        <h2 id="checkout-title">Resumo da sua inscrição</h2>
        <p>
          Confira os detalhes da opção selecionada antes de prosseguir para a finalização segura:
        </p>
        <div className="checkout-summary-box">
          <strong>{selection.planName}</strong>
          <span>{selection.price} · Pagamento único</span>
        </div>
        <ul className="feature-list">
          {selection.items.map((label) => (
            <li key={label}>
              <Check aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
        <p style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
          <ShieldCheck size={18} aria-hidden="true" />
          <span>Acesso imediato em PDF · 7 dias de garantia incondicional</span>
        </p>
        <Button onClick={onClose}>Voltar para a página</Button>
      </div>
    </div>
  )
}

function LegalModal({ docKey, onClose }: { docKey: LegalDocKey | null; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!docKey) return
    const previous = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [docKey, onClose])

  if (!docKey) return null
  const doc = pageContent.legalDocs[docKey]

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="modal modal-light" role="dialog" aria-modal="true" aria-labelledby="legal-title">
        <button ref={closeButton} className="close" type="button" onClick={onClose} aria-label="Fechar">
          <X />
        </button>
        <h2 id="legal-title">{doc.title}</h2>
        {doc.paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </div>
  )
}

function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [checkoutSelection, setCheckoutSelection] = useState<CheckoutSelection | null>(null)
  const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null)
  const [faqOpen, setFaqOpen] = useState<number | null>(0)
  const cancelScrollRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    document.title = seo.title
    const setMeta = (attribute: 'name' | 'property', key: string, content: string) => {
      if (!content) return
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute(attribute, key)
        document.head.append(tag)
      }
      tag.content = content
    }

    setMeta('name', 'description', seo.description)
    setMeta('name', 'robots', seo.robots)
    setMeta('property', 'og:title', seo.ogTitle)
    setMeta('property', 'og:description', seo.ogDescription)
    setMeta('property', 'og:image', seo.ogImage)

    if (seo.canonical) {
      let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.append(canonical)
      }
      canonical.href = seo.canonical
    }

    Object.entries({
      '--brand-primary': theme.brand.primary,
      '--brand-primary-dark': theme.brand.primaryDark,
      '--brand-primary-light': theme.brand.primaryLight,
      '--cta-color': theme.cta.color,
      '--cta-dark': theme.cta.dark,
      '--cta-light': theme.cta.light,
    }).forEach(([key, value]) => document.documentElement.style.setProperty(key, value))
  }, [])

  const openSimpleCheckout = () => {
    setModalOpen(false)
    if (links.checkoutSimple) {
      window.location.href = withAttributionParams(links.checkoutSimple)
      return
    }
    setCheckoutSelection({
      planName: pageContent.offers.simple.title,
      price: pageContent.offers.simple.cashValue,
      items: pageContent.offers.simple.included,
    })
  }

  const openUpgradeCheckout = () => {
    setModalOpen(false)
    if (links.checkoutUpgrade) {
      window.location.href = withAttributionParams(links.checkoutUpgrade)
      return
    }
    setCheckoutSelection({
      planName: `${pageContent.offers.complete.title} (Condição Especial)`,
      price: pageContent.offers.popup.cashValue,
      items: pageContent.offers.popup.items.map((item) => item.label),
    })
  }

  const openCompleteCheckout = () => {
    if (links.checkoutComplete) {
      window.location.href = withAttributionParams(links.checkoutComplete)
      return
    }
    setCheckoutSelection({
      planName: pageContent.offers.complete.title,
      price: pageContent.offers.complete.cashValue,
      items: pageContent.offers.complete.items.map((item) => item.label),
    })
  }

  const smoothScrollToOffer = (targetId: string) => {
    const target = document.getElementById(targetId)
    if (!target) return

    cancelScrollRef.current?.()

    const root = document.documentElement
    const scroller = (document.scrollingElement as HTMLElement | null) || root
    const startY = window.scrollY || scroller.scrollTop || document.body.scrollTop || 0
    const rect = target.getBoundingClientRect()
    const viewportHeight = window.innerHeight || root.clientHeight
    const featuredCard = document.querySelector<HTMLElement>('.offer-card.featured')
    const featuredRect = featuredCard?.getBoundingClientRect()
    const isStacked = Boolean(featuredRect && featuredRect.top > rect.bottom - 10)

    let desiredTargetY: number
    if (isStacked && featuredRect) {
      const desiredFeaturedVisible = Math.min(380, Math.max(280, viewportHeight * 0.44))
      const rawTargetY = startY + featuredRect.top - (viewportHeight - desiredFeaturedVisible)
      const maxToKeepSimpleCta = startY + rect.top + Math.max(0, rect.height - 260)
      desiredTargetY = Math.min(rawTargetY, maxToKeepSimpleCta)
    } else {
      const viewportOffset = Math.max(
        20,
        (viewportHeight - Math.min(rect.height, viewportHeight - 40)) / 2,
      )
      desiredTargetY = startY + rect.top - viewportOffset
    }

    const maxScroll = Math.max(0, scroller.scrollHeight - viewportHeight)
    const targetY = Math.min(maxScroll, Math.max(0, desiredTargetY))
    const distance = targetY - startY

    if (Math.abs(distance) < 2) return

    const prevScrollBehavior = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'

    const duration = 900
    let startTime: number | null = null
    let frameId = 0
    let cancelled = false

    const cleanup = () => {
      if (frameId) window.cancelAnimationFrame(frameId)
      root.style.scrollBehavior = prevScrollBehavior
      window.removeEventListener('wheel', onUserInterrupt)
      window.removeEventListener('touchmove', onUserInterrupt)
      if (cancelScrollRef.current === cancel) {
        cancelScrollRef.current = null
      }
    }

    const cancel = () => {
      cancelled = true
      cleanup()
    }

    const onUserInterrupt = (event: Event) => {
      if (startTime === null || performance.now() - startTime < 120) return
      if (event instanceof WheelEvent && Math.abs(event.deltaY) < 4) return
      cancel()
    }

    cancelScrollRef.current = cancel
    window.addEventListener('wheel', onUserInterrupt, { passive: true })
    window.addEventListener('touchmove', onUserInterrupt, { passive: true })

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

    const step = (timestamp: number) => {
      if (cancelled) return
      if (startTime === null) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const nextY = Math.round(startY + distance * easeInOutCubic(progress))

      window.scrollTo(0, nextY)
      if (Math.abs((window.scrollY || scroller.scrollTop) - nextY) > 2 && scroller.scrollTop !== nextY) {
        scroller.scrollTop = nextY
      }

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step)
      } else {
        cleanup()
      }
    }

    frameId = window.requestAnimationFrame(step)
  }

  return (
    <>
      <UrgencyBar />
      <main>
        {/* 01 — HERO */}
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-media">
              {renderMedia(
                {
                  src: pageContent.hero.image,
                  srcSet: pageContent.hero.imageSrcSet,
                  sizes: pageContent.hero.imageSizes,
                  width: pageContent.hero.imageWidth,
                  height: pageContent.hero.imageHeight,
                  alt: pageContent.hero.imageAlt,
                  label: 'Mockup do material no notebook, tablet, celular e páginas impressas',
                  ratio: '3:2',
                },
                true,
              )}
            </div>
            <h1>
              <HighlightText text={pageContent.hero.headline} />
            </h1>
            <p className="lead">
              <HighlightText text={pageContent.hero.body} />
            </p>
          </div>
        </section>

        {/* 02 — RESULTADOS */}
        <section className="section section-muted">
          <div className="container">
            <h2 className="results-title">{pageContent.results.title}</h2>
            <Carousel />
          </div>
        </section>

        {/* 03 — ENTREGÁVEIS E MÓDULOS */}
        <section className="section">
          <div className="container">
            <h2>
              <HighlightText text={pageContent.modulesSection.title} />
            </h2>
            <p className="section-subtitle">
              <HighlightText text={pageContent.modulesSection.subtitle} />
            </p>
            <DeliverablesCarousel />
            <div className="hero-action">
              <Button
                href="#oferta-simples"
                onClick={(event) => {
                  event.preventDefault()
                  smoothScrollToOffer('oferta-simples')
                }}
              >
                {pageContent.hero.ctaLabel}
              </Button>
              <img
                src={pageContent.hero.securityImage}
                alt={pageContent.hero.securityImageAlt}
                width={525}
                height={44}
                loading="lazy"
                decoding="async"
              />
              {pageContent.hero.subTrust && (
                <p className="hero-subtrust">{pageContent.hero.subTrust}</p>
              )}
            </div>
            <div className="modules-heading">
              <div className="section-divider" aria-hidden="true" />
              <h2 className="results-title">{pageContent.modulesSection.eyebrow}</h2>
            </div>
            <Modules />
            <ul className="format-highlights" aria-label="Características do material">
              {pageContent.formatHighlights.map((highlight) => (
                <li key={highlight}>
                  <Check size={18} aria-hidden="true" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 04 — BÔNUS EXCLUSIVOS */}
        <section className="section section-muted">
          <div className="container">
            <h2>
              <HighlightText text={pageContent.bonusesSection.title} />
            </h2>
            <p className="section-subtitle">
              <HighlightText text={pageContent.bonusesSection.subtitle} />
            </p>
            <div className="card-grid">
              {pageContent.bonuses.map((item) => (
                <article className="content-card bonus" key={item.id}>
                  <div
                    className={
                      item.portrait
                        ? 'square-media bonus-media bonus-media-portrait'
                        : 'square-media bonus-media'
                    }
                  >
                    <img
                      src={item.src}
                      srcSet={item.srcSet}
                      sizes={item.sizes}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <span className="card-tag">
                    🎁 <strong>{item.eyebrow}</strong>
                    {item.eyebrowSuffix ? `: ${item.eyebrowSuffix}` : null}
                  </span>
                  <h3>{item.title}</h3>
                  <div className="bonus-price-row">
                    <s>{item.value}</s>
                    <span className="bonus-free">{item.freeLabel}</span>
                  </div>
                </article>
              ))}
            </div>
            <div className="bonus-summary">
              <p className="bonus-summary-label">{pageContent.bonusesSection.summaryLabel}</p>
              <div className="bonus-summary-prices">
                <s>{pageContent.bonusesSection.summaryOriginal}</s>
                <strong>{pageContent.bonusesSection.summaryFree}</strong>
              </div>
              <p className="bonus-summary-note">{pageContent.bonusesSection.summaryNote}</p>
            </div>
          </div>
        </section>

        {/* 05 — OFERTAS */}
        <section className="section" id="ofertas">
          <div className="container">
            <h2>
              <HighlightText text={pageContent.offersSection.title} />
            </h2>
            <div className="offers-intro">
              {pageContent.offersSection.paragraphs.map((paragraph, index) => (
                <p key={index}>
                  <HighlightText text={paragraph} />
                </p>
              ))}
            </div>
            <div className="offers">
              <article className="offer-card" id="oferta-simples">
                <h3>{pageContent.offers.simple.title}</h3>
                <FeatureList items={pageContent.offers.simple.included} />
                <Price
                  previousPrice={pageContent.offers.simple.previousPrice}
                  installmentCount={pageContent.offers.simple.installmentCount}
                  installmentValue={pageContent.offers.simple.installmentValue}
                  cashValue={pageContent.offers.simple.cashValue}
                />
                <div className="offer-action">
                  <Button kind="secondary" onClick={() => setModalOpen(true)}>
                    {pageContent.offers.simple.ctaLabel}
                  </Button>
                  <img
                    src={pageContent.offersSection.paymentSecurityImage}
                    alt={pageContent.offersSection.paymentSecurityAlt}
                    width={554}
                    height={119}
                    loading="lazy"
                    decoding="async"
                  />
                  {pageContent.offers.simple.trustNote && (
                    <p className="offer-trust-note">{pageContent.offers.simple.trustNote}</p>
                  )}
                </div>
              </article>

              <article className="offer-card featured">
                <span className="offer-badge">{pageContent.offers.complete.badge}</span>
                <h3>{pageContent.offers.complete.title}</h3>
                <FeatureList items={pageContent.offers.complete.items} />
                <Price
                  previousPrice={pageContent.offers.complete.previousPrice}
                  installmentCount={pageContent.offers.complete.installmentCount}
                  installmentValue={pageContent.offers.complete.installmentValue}
                  cashValue={pageContent.offers.complete.cashValue}
                />
                <div className="offer-action">
                  {links.checkoutComplete ? (
                    <Button href={withAttributionParams(links.checkoutComplete)}>
                      {pageContent.offers.complete.ctaLabel}
                    </Button>
                  ) : (
                    <Button onClick={openCompleteCheckout}>
                      {pageContent.offers.complete.ctaLabel}
                    </Button>
                  )}
                  <img
                    src={pageContent.offersSection.paymentSecurityImage}
                    alt={pageContent.offersSection.paymentSecurityAlt}
                    width={554}
                    height={119}
                    loading="lazy"
                    decoding="async"
                  />
                  {pageContent.offers.complete.trustNote && (
                    <p className="offer-trust-note">{pageContent.offers.complete.trustNote}</p>
                  )}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 07 — GARANTIA INCONDICIONAL */}
        <section className="section section-guarantee">
          <div className="container guarantee">
            <img
              className="guarantee-seal"
              src={pageContent.guarantee.image}
              alt={pageContent.guarantee.imageAlt}
              width={523}
              height={523}
              loading="lazy"
              decoding="async"
            />
            <div>
              <h2>
                <HighlightText text={pageContent.guarantee.title} />
              </h2>
              <p>
                <HighlightText text={pageContent.guarantee.body} />
              </p>
            </div>
          </div>
        </section>

        {/* 08 — PERGUNTAS FREQUENTES */}
        <section className="section">
          <div className="container narrow">
            <h2>{pageContent.faqSection.title}</h2>
            <div className="faq">
              {pageContent.faq.map((item, index) => {
                const expanded = faqOpen === index
                return (
                  <div className="faq-item" key={item.question}>
                    <button
                      type="button"
                      onClick={() => setFaqOpen(expanded ? null : index)}
                      aria-expanded={expanded}
                      aria-controls={`faq-${index}`}
                    >
                      <span>{item.question}</span>
                      {expanded ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
                    </button>
                    <div id={`faq-${index}`} hidden={!expanded}>
                      <p>
                        <HighlightText text={item.answer} />
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <strong>{pageContent.footer.brand}</strong>
          <p>{pageContent.footer.copyright}</p>
          <nav aria-label="Links legais">
            <button type="button" className="footer-link" onClick={() => setLegalDoc('terms')}>
              Termos de Uso
            </button>
            <button type="button" className="footer-link" onClick={() => setLegalDoc('privacy')}>
              Política de Privacidade
            </button>
            <button type="button" className="footer-link" onClick={() => setLegalDoc('refund')}>
              Política de Reembolso
            </button>
          </nav>
          <p className="footer-disclaimer">{pageContent.footer.disclaimer}</p>
        </div>
      </footer>

      <UpgradeModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAcceptUpgrade={openUpgradeCheckout}
        onContinueSimple={openSimpleCheckout}
      />
      <CheckoutSummaryModal
        selection={checkoutSelection}
        onClose={() => setCheckoutSelection(null)}
      />
      <LegalModal docKey={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  )
}

export default App
