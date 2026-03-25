import type { PropsWithChildren, ReactNode } from 'react'
import { cn } from '../../utils/cn'

interface CardProps {
  title: string
  subtitle?: string
  className?: string
  action?: ReactNode
}

export function Card({ title, subtitle, className, action, children }: PropsWithChildren<CardProps>) {
  return (
    <section className={cn('rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/80', className)}>
      <header className="mb-4 flex items-start justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>
        {action}
      </header>
      {children}
    </section>
  )
}
