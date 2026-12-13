import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

type WelcomeBannerProps = {
  title: string
  text: string
  initials: string
  children?: ReactNode
}

function WelcomeBanner({ title, text, initials, children }: WelcomeBannerProps) {
  const { i18n } = useTranslation()
  const today = new Date().toLocaleDateString(i18n.language, { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-primary-dark via-primary to-[#17795c] text-page p-6 sm:p-7">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(circle,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div aria-hidden="true" className="absolute -top-20 -right-10 -z-10 w-64 h-64 rounded-full bg-accent/30 blur-3xl" />

      <div className="flex flex-wrap items-center gap-5">
        <span className="hidden sm:grid w-16 h-16 shrink-0 rounded-2xl bg-sand text-primary-dark place-items-center font-heading text-2xl font-bold shadow-lg">
          {initials}
        </span>
        <div className="flex-1 min-w-[200px]">
          <p className="text-sm text-sage first-letter:uppercase">{today}</p>
          <h1 className="font-heading text-[28px] font-bold tracking-[-0.5px]">{title}</h1>
          <p className="mt-1 text-sm text-sage">{text}</p>
        </div>
        {children}
      </div>
    </section>
  )
}

export default WelcomeBanner