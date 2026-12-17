import { useEffect, useRef, useState, type ReactNode } from 'react'

export const illustrations = {
  rental: 'e259a0bce1960103.svg',
  area: '00e7e8e717ca7a09.svg',
  camera: '6d910ead69cff0fd.svg',
  compactCamera: '074d4f95226e1c5a.svg',
  success: '81b0116f67d24d31.svg',
  error: '69f041085dd2a2a7.svg',
  singleDetail: '1b5ac65d76e2981d.svg',
  singleOverall: '97846ce4d38451c1.svg',
  pairDetail: '58376ea6741df424.svg',
  pairOverall: '13b1fd03403508e8.svg',
  reviewDetail: '1a993d28de098f0c.svg',
  reviewOverall: '873f4de2d87ff0fe.svg',
}

export function Illustration({ name, alt = '', className = '' }: {
  name: keyof typeof illustrations, alt?: string, className?: string
}) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <span className="inline-flex min-h-12 items-center rounded-lg bg-preview px-2 text-center text-sm text-ink">Náhľad nie je dostupný</span>
    : <img src={`${import.meta.env.BASE_URL}assets/${illustrations[name]}`} alt={alt} onError={() => setFailed(true)} className={`block max-w-full h-auto ${className}`} />
}

const styles = {
  primary: 'min-h-[52px] border-action bg-action text-[#f5f5f5] hover:bg-[#3e3e3e]',
  neutral: 'min-h-11 border-neutral-edge bg-neutral text-[#1e1e1e] hover:bg-[#d6d6d6]',
  outline: 'min-h-[52px] border-brand text-brand hover:bg-mint font-semi text-[14px] font-semibold',
}

export function Button({ children, onClick, variant = 'primary', tall = false }: {
  children: ReactNode, onClick: () => void, variant?: keyof typeof styles, tall?: boolean
}) {
  return <button type="button" onClick={onClick} className={`w-full cursor-pointer rounded-lg border px-3 py-2 text-base leading-tight ${styles[variant]} ${tall ? 'min-h-[52px]' : ''}`}>{children}</button>
}

export function Card({ children, className = '' }: { children: ReactNode, className?: string }) {
  return <section className={`min-w-0 rounded-[18px] border border-line bg-white ${className}`}>{children}</section>
}

export function Note({ title, children, className = '' }: { title: string, children: ReactNode, className?: string }) {
  return <aside className={`min-h-[82px] self-start rounded-xl bg-mint px-[15px] py-3 text-[12px] leading-[17px] md:p-5 md:text-sm ${className}`}>
    <h2 className="font-strong font-bold text-brand-deep">{title}</h2>
    <p className="mt-1.5 text-muted">{children}</p>
  </aside>
}

export function Progress({ step }: { step?: number }) {
  return <div className="mt-[18px] h-1">
    {step && <div role="progressbar" aria-label="Priebeh odovzdania" aria-valuemin={0} aria-valuemax={4} aria-valuenow={step} className="grid h-full grid-cols-4 gap-[7px] md:gap-3">
      {[1, 2, 3, 4].map((segment) => <span key={segment} className={`rounded-full ${segment <= step ? 'bg-brand' : 'bg-line'}`} />)}
    </div>}
  </div>
}

export function Header({ step, eyebrow, title, intro, back }: {
  step?: number, eyebrow: string, title: string, intro: string, back?: () => void
}) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    document.title = `${title} – CARSHARING`
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [title])

  return <header>
    <div className="relative flex items-center gap-[11px] font-strong text-[13px] leading-[22px] font-bold">
      <span aria-hidden="true" className="grid size-7 place-items-center rounded-lg bg-brand text-[15px] text-white">C</span>
      <span>CARSHARING</span>
      {back && <button type="button" onClick={back} aria-label="Späť na predchádzajúci krok" className="absolute right-0 grid size-11 cursor-pointer place-items-center rounded-lg border border-line bg-white text-brand hover:bg-mint">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m12 5-7 7 7 7M5 12h14" /></svg>
      </button>}
    </div>
    <Progress step={step} />
    <div className="mt-[17px] border-b border-line pb-[3px] md:pb-5">
      <p className="font-strong text-[11px] leading-4 font-bold text-brand">{eyebrow}</p>
      <h1 tabIndex={-1} ref={heading} className="mt-[11px] font-strong text-[26px] leading-8 font-bold md:text-[32px] md:leading-10 lg:text-[36px]">{title}</h1>
      <p aria-live="polite" className="mt-[22px] min-h-[42px] max-w-[60ch] text-sm leading-[21px] text-muted md:mt-3 md:min-h-0 md:text-base">{intro}</p>
    </div>
  </header>
}

export function Layout({ children, actions, footerClass = '', bodyClass = '', ...header }: Parameters<typeof Header>[0] & {
  children: ReactNode, actions?: ReactNode, footerClass?: string, bodyClass?: string
}) {
  return <main className="mx-auto flex min-h-[min(844px,100dvh)] w-full max-w-[420px] flex-col px-6 pt-[31px] pb-[53px] sm:max-w-[600px] md:min-h-0 md:max-w-[880px] md:px-10 md:pt-10 lg:max-w-[1056px] lg:px-12">
    <Header {...header} />
    <div key={header.title} className={`motion-safe:animate-[screen-in_180ms_ease-out] ${bodyClass || 'mt-7'}`}>{children}</div>
    {actions && <footer className={`mt-auto grid gap-[7px] pt-8 md:mt-0 md:ml-auto md:w-full md:max-w-[360px] md:pt-8 ${footerClass}`}>{actions}</footer>}
  </main>
}
