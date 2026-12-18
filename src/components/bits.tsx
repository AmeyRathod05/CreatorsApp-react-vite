import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import authBg from '@/assets/figma/auth-bg.jpg'
import { TriangleAlert } from 'lucide-react'

/* ---------- Auth backdrop ---------- */
export function AuthBackdrop() {
  return (
    <div className="fixed inset-0 overflow-hidden bg-white">
      <img src={authBg} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-white/40 backdrop-blur-[5px]" />
    </div>
  )
}

/* ---------- Cards ---------- */
export function AuthCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative z-10 mx-auto w-[560px] max-w-[calc(100vw-32px)] rounded-3xl border border-line bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)]', className)}>
      {children}
    </div>
  )
}

export function ProfileCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative z-10 mx-auto w-[520px] max-w-[calc(100vw-32px)] rounded-2xl border border-line bg-white px-10 py-12 shadow-[0_4px_16px_rgba(0,0,0,0.06)]', className)}>
      {children}
    </div>
  )
}

/* ---------- Buttons ---------- */
export function Btn({
  children,
  variant = 'primary',
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'purple' | 'disabled' | 'outline' | 'ghost' | 'muted'
}) {
  const styles: Record<string, string> = {
    primary: 'bg-ink text-white',
    purple: 'bg-primary text-white',
    disabled: 'bg-disabled text-disabled-text',
    outline: 'bg-white text-ink border border-line',
    ghost: 'bg-transparent text-ink-3',
    muted: 'bg-[#eceae7] text-[#a09fa8]',
  }
  return (
    <button
      className={cn(
        'flex h-12 w-full items-center justify-center gap-2 rounded-lg px-6 text-base font-semibold leading-6',
        styles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

/* ---------- Fields ---------- */
export function Field({
  value,
  onChange,
  placeholder,
  type = 'text',
  error,
  className,
  right,
  onKeyDown,
}: {
  value: string
  onChange?: (v: string) => void
  placeholder: string
  type?: string
  error?: boolean
  className?: string
  right?: ReactNode
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void
}) {
  return (
    <div
      className={cn(
        'flex h-14 w-full items-center rounded-lg border bg-white px-4',
        error ? 'border-[1.5px] border-[#db332e]' : 'border-line',
        className,
      )}
    >
      <input
        type={type}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="h-full w-full bg-transparent text-base leading-6 text-ink outline-none placeholder:text-gray-500"
      />
      {right}
    </div>
  )
}

export function ErrorNote({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-1.5">
      <TriangleAlert className="size-3.5 text-[#db332e]" strokeWidth={2} />
      <span className="font-inter text-xs leading-[14.5px] text-[#db332e]">{children}</span>
    </div>
  )
}

/* ---------- Misc ---------- */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('text-xs font-semibold uppercase tracking-[0.05em] text-ink-3', className)}>
      {children}
    </span>
  )
}

export function BackRow({ onClick }: { onClick?: () => void }) {
  return (
    <button onClick={onClick} className="flex size-4 items-center justify-center">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M12.5 8H3.5M3.5 8L8 3.5M3.5 8L8 12.5" stroke="#5f5f69" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

export function EmailChip({ email, onEdit }: { email: string; onEdit?: () => void }) {
  return (
    <div className="flex h-14 w-full items-center justify-between rounded-lg bg-surface-4 px-4">
      <span className="truncate text-base leading-6 text-ink-2">{email}</span>
      <button onClick={onEdit} className="text-base font-semibold leading-6 text-ink">
        Edit
      </button>
    </div>
  )
}

function luminance(hex: string) {
  const m = hex.replace('#', '')
  if (m.length !== 6) return 0
  const r = parseInt(m.slice(0, 2), 16) / 255
  const g = parseInt(m.slice(2, 4), 16) / 255
  const b = parseInt(m.slice(4, 6), 16) / 255
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function Avatar({
  initials,
  src,
  bg = '#2b2b2b',
  size = 32,
  className,
}: {
  initials: string
  src?: string | null
  bg?: string
  size?: number
  className?: string
}) {
  return (
    <div
      className={cn('flex shrink-0 items-center justify-center overflow-hidden rounded-full', className)}
      style={{ width: size, height: size, background: src ? undefined : bg }}
    >
      {src ? (
        <img src={src} alt="" className="h-full w-full object-cover" />
      ) : (
        <span
          className="font-geist font-semibold"
          style={{
            fontSize: size <= 28 ? size * 0.54 : size * 0.375,
            color: luminance(bg) > 0.55 ? '#353241' : '#ffffff',
          }}
        >
          {initials}
        </span>
      )}
    </div>
  )
}
