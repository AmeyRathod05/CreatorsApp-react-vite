import { type ReactNode, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronUp,
  Copy,
  Globe,
  Handshake,
  House,
  Images,
  MessagesSquare,
  Wallet,
  Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useApp } from '@/store/app'

const OVERVIEW = [
  { label: 'Home', icon: House, to: '/home' },
  { label: 'Bookings', icon: Calendar, to: '/dashboard' },
  { label: 'Messages', icon: MessagesSquare, to: '/dashboard' },
  { label: 'Analytics', icon: BarChart3, to: '/dashboard' },
]
const MAIN = [
  { label: 'Brands & Work', icon: Handshake, badge: '3', to: '/dashboard' },
  { label: 'DM Automation', icon: Zap, to: '/dashboard' },
  { label: 'Scheduling Posts', icon: Images, to: '/dashboard' },
]
const MORE = [
  { label: 'Wallet & Earnings', icon: Wallet, to: '/dashboard' },
  { label: 'Learn & Earn', icon: BookOpen, to: '/dashboard' },
]

function NavItem({ label, icon: Icon, active, badge, to = '/dashboard', light }: { label: string; icon: any; active?: boolean; badge?: string; to?: string; light?: boolean }) {
  return (
    <Link to={to}
      className={cn(
        'flex h-[42px] items-center justify-between rounded-lg px-2.5',
        active ? (light ? 'bg-[#f0eeeb]' : 'border border-line bg-white') : 'bg-transparent',
      )}
    >
      <span className="flex items-center gap-2.5">
        <Icon className="size-4 text-[#5f5f69]" strokeWidth={1.8} />
        <span className="font-geist text-base leading-6 text-[#353241]">{label}</span>
      </span>
      {badge && (
        <span className="flex size-[18px] items-center justify-center rounded-full bg-danger">
          <span className="text-xs text-white">{badge}</span>
        </span>
      )}
    </Link>
  )
}

function initialsOf(...parts: (string | undefined)[]) {
  const letters = parts
    .filter(Boolean)
    .join(' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w![0]!.toUpperCase())
  return letters.join('') || 'A'
}

export function AppShell({
  children,
  active = 'Bookings',
  lightSidebar = false,
}: {
  children: ReactNode
  active?: string
  lightSidebar?: boolean
}) {
  const username = useApp((s) => s.username) || 'aanya'
  const firstName = useApp((s) => s.firstName)
  const lastName = useApp((s) => s.lastName)
  const rawAvatar = useApp((s) => s.avatar)
  const avatar = rawAvatar && !rawAvatar.startsWith('blob:') ? rawAvatar : null
  const displayName = [firstName, lastName].filter(Boolean).join(' ') || 'Karina Dang'
  const initials = initialsOf(firstName, lastName, username)
  const [copied, setCopied] = useState(false)

  return (
    <div className="flex min-h-screen bg-white">
      {/* Sidebar */}
      <aside
        className={cn(
          'flex h-full w-[266px] shrink-0 flex-col gap-5 border-r border-[#f0eeeb] px-5 py-6',
          lightSidebar ? 'bg-white' : 'bg-[#f5f6f9]',
        )}
      >
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2">
          <span className="size-6 rounded-md bg-ink" />
          <span className="font-geist text-base font-semibold leading-6 text-[#353241]">Creators.app</span>
        </Link>

        {/* Website pill */}
        <div className="flex flex-col gap-2">
          <span className="font-geist text-xs leading-4 text-[#6c6c77]">YOUR WEBSITE</span>
          <Link
            to="/website"
            className={cn(
              'flex h-14 items-center gap-3 rounded-xl px-3',
              lightSidebar ? 'border border-[#e3e0db] bg-[#fafaf8]' : 'border border-line bg-white',
            )}
          >
            {avatar ? (
              <img src={avatar} alt="" className="size-8 rounded-full object-cover" />
            ) : (
              <span className="flex size-8 items-center justify-center rounded-full bg-[#2b2b2b] font-manrope text-[12px] font-semibold tracking-wide text-white">
                {initials}
              </span>
            )}
            <span className="flex-1 truncate font-manrope text-[13px] font-medium leading-[18px] text-[#353241]">
              creators.app/{username}
            </span>
            <ChevronDown className="size-4 text-[#5f5f69]" />
          </Link>
        </div>

        {/* Nav groups */}
        <nav className="flex flex-col gap-0.5">
          <div className="px-2.5 pb-1.5 pt-1">
            <span className="font-geist text-xs leading-4 text-[#6c6c77]">OVERVIEW</span>
          </div>
          {OVERVIEW.map((i) => (
            <NavItem key={i.label} {...i} active={active === i.label} light={lightSidebar} />
          ))}
        </nav>
        <nav className="flex flex-col gap-0.5">
          <div className="px-2.5 pb-1.5 pt-1">
            <span className="font-geist text-xs leading-4 text-[#6c6c77]">MAIN</span>
          </div>
          {MAIN.map((i) => (
            <NavItem key={i.label} {...i} active={active === i.label} light={lightSidebar} />
          ))}
        </nav>
        <nav className="flex flex-col gap-0.5">
          <div className="px-2.5 pb-1.5 pt-1">
            <span className="font-geist text-xs leading-4 text-[#6c6c77]">MORE</span>
          </div>
          {MORE.map((i) => (
            <NavItem key={i.label} {...i} active={active === i.label} light={lightSidebar} />
          ))}
        </nav>

        <div className="flex-1" />

        {/* Account */}
        <Link to="/profile" className="flex h-[63px] items-center justify-between rounded-xl border border-line bg-white px-2.5 py-2">
          {avatar ? (
            <img src={avatar} alt="" className="size-8 rounded-full object-cover" />
          ) : (
            <span className="flex size-8 items-center justify-center rounded-full bg-[#2b2b2b] font-manrope text-[12px] font-semibold text-white">
              {initials}
            </span>
          )}
          <span className="flex-1">
            <span className="block font-manrope text-sm font-semibold leading-6 text-[#353241]">{displayName}</span>
            <span className="block font-manrope text-[11px] leading-4 text-[#6c6c77]">karinadang.design@gmail.com</span>
          </span>
          <span className="flex flex-col">

            <ChevronUp className="size-4 text-[#5f5f69]" />

            <ChevronDown className="size-4 text-[#5f5f69]" />
            
          </span>
        </Link>
      </aside>

      {/* Main */}
      <main className="min-w-0 flex-1">{children}</main>

      {/* Floating booking link pill */}
      <div className="fixed bottom-5 right-5 z-40 flex h-[53px] items-center gap-2.5 rounded-full border border-line bg-white py-2 pl-4 pr-2 shadow-[0_8px_24px_rgba(0,0,0,0.14)]">
        <Globe className="size-4 text-[#353241]" />
        <span className="flex flex-col">
          <span className="text-[11px] font-medium leading-[14px] text-[#5f5f69]">Your booking page</span>
          <span className="text-[13px] font-semibold leading-[17px] text-ink">creator.link/aisha</span>
        </span>
        <button
          onClick={() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          }}
          className="flex h-[35px] items-center gap-1.5 rounded-full border border-line px-3.5 text-[13px] font-semibold text-ink"
        >
          {copied ? 'Copied' : <><Copy className="size-3.5" /> Copy</>}
        </button>
        <button className="flex h-[33px] items-center gap-1.5 rounded-full bg-ink px-3.5 text-[13px] font-semibold text-white">
          <ArrowUpRight className="size-3.5" /> Open
        </button>
      </div>
    </div>
  )
}
