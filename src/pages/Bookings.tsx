import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowUpRight,
  Bell,
  Calendar,
  CalendarCheck,
  ChevronRight,
  Check,
  Clock,
  Handshake,
  Link2,
  Phone,
  Radio,
  Sparkles,
  TrendingUp,
  Video,
  Wallet,
} from 'lucide-react'
import { AppShell } from '@/components/AppShell'
import { CallNotification } from '@/components/CallNotification'
import { Avatar } from '@/components/bits'
import { requests, upcoming, inr, type FanRequest } from '@/lib/data'
import { useApp, type CallState } from '@/store/app'
import { cn } from '@/lib/utils'

/* ---------- small pieces ---------- */

function TypeChip({ type, minutes }: { type: 'Video' | 'Voice'; minutes: number }) {
  const Icon = type === 'Video' ? Video : Phone
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#353241]">
      <Icon className="size-3 text-[#353241]" />
      {type} · {minutes} min
    </span>
  )
}

function RespondChip({ hours }: { hours: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff4e5] px-2.5 py-1 text-[11px] font-medium text-[#b06810]">
      <Clock className="size-3" /> Respond in {hours}
    </span>
  )
}

function SectionHead({ label, count, note }: { label: string; count?: number; note?: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] font-semibold uppercase tracking-[0.6px] text-[#5f5f69]">{label}</span>
      {count !== undefined && (
        <span className="flex h-[18px] min-w-[22px] items-center justify-center rounded-full bg-[#f5f6f9] px-[7px] text-[11px] font-semibold text-ink">
          {count}
        </span>
      )}
      <span className="flex-1" />
      {note && <span className="text-xs leading-4 text-[#8a8a96]">{note}</span>}
    </div>
  )
}

/* ---------- request card ---------- */

function RequestCard({ r, selected, onDetails, onAccept, onDecline }: {
  r: FanRequest
  selected?: boolean
  onDetails: () => void
  onAccept: () => void
  onDecline: () => void
}) {
  return (
    <div className={cn('flex flex-col gap-3.5 rounded-[14px] p-5', selected ? 'border-2 border-ink' : 'border border-line')}>
      <div className="flex items-start gap-2">
        <Avatar initials={r.initials} src={r.avatar} bg={r.avatarBg} size={24} className="rounded-[12px]" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-semibold leading-5 text-ink">{r.name}</span>
            <TypeChip type={r.type} minutes={r.minutes} />
          </div>
          <span className="text-[13px] leading-[17px] text-[#5f5f69]">
            {r.handle} · {r.meta}
          </span>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className="text-[15px] font-semibold leading-5 text-ink">{inr(r.price)}</span>
          {r.respondIn && <RespondChip hours={r.respondIn} />}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="flex items-center gap-1.5 text-[13px] font-medium leading-[17px] text-[#353241]">
          <Calendar className="size-3.5 text-[#5f5f69]" /> {r.when}
        </span>
        {r.conflict && (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-white px-2 py-1 text-[11px] font-medium text-[#353241]">
            <Clock className="size-[11px]" /> {r.conflict}
          </span>
        )}
        {r.note && <p className="text-[13px] leading-[19px] text-[#5f5f69]">{r.note}</p>}
      </div>

      <div className="flex items-center">
        <button onClick={onDetails} className="flex items-center gap-1 text-[13px] font-medium text-[#353241]">
          View details <ChevronRight className="size-3" />
        </button>
        <span className="flex-1" />
        <button
          onClick={onDecline}
          className="mr-2.5 flex h-[35px] items-center rounded-[10px] border border-line bg-white px-3.5 text-[13px] font-semibold text-ink"
        >
          Decline
        </button>
        <button
          onClick={onAccept}
          className="flex h-[33px] items-center rounded-[10px] bg-ink px-3.5 text-[13px] font-semibold text-white"
        >
          Accept
        </button>
      </div>
    </div>
  )
}

/* ---------- decline modal ---------- */

const REASONS = ["I'm not available then", 'Not something I offer', 'Fully booked this week', 'Other']

function DeclineModal({ r, onClose, onConfirm }: { r: FanRequest; onClose: () => void; onConfirm: () => void }) {
  const [reason, setReason] = useState(REASONS[0])
  const [msg, setMsg] = useState('')
  const [sendLink, setSendLink] = useState(true)
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/60 p-6">
      <div className="flex max-h-[calc(100vh-48px)] w-[560px] max-w-full flex-col gap-[18px] overflow-y-auto rounded-[18px] bg-white p-7 shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <h2 className="text-[19px] font-semibold leading-6 text-ink">Decline {r.name.split(' ')[0]}'s request?</h2>
            <p className="mt-0.5 text-[13px] leading-[17px] text-[#5f5f69]">
              {r.when} · {r.type} · {r.minutes} min · {inr(r.price)}
            </p>
          </div>
          <button onClick={onClose} className="text-[15px] text-[#5f5f69]">✕</button>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-semibold text-[#353241]">Reason</span>
          <div className="flex flex-wrap gap-2">
            {REASONS.map((x) => (
              <button
                key={x}
                onClick={() => setReason(x)}
                className={cn(
                  'rounded-full px-3 py-[7px] text-[13px] font-medium',
                  reason === x ? 'bg-ink text-white' : 'border border-line bg-white text-[#353241]',
                )}
              >
                {x}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[13px] font-semibold text-[#353241]">Message for {r.name.split(' ')[0]}</span>
            <span className="text-[13px] text-[#8a8a96]">(optional)</span>
          </div>
          <p className="text-xs leading-[17px] text-[#5f5f69]">{r.name.split(' ')[0]} will see this. A short note on why helps.</p>
          <div className="relative rounded-[10px] border-[1.5px] border-ink bg-white px-3.5 pb-2.5 pt-3">
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value.slice(0, 300))}
              placeholder={`e.g. “So sorry ${r.name.split(' ')[0]}, I'm travelling that day — would love to chat another time!”`}
              className="h-[72px] w-full resize-none bg-transparent font-inter text-sm leading-[21px] text-ink outline-none placeholder:text-[#a09fa8]"
            />
            <span className="absolute bottom-2 right-3.5 text-[11px] text-[#8a8a96]">{msg.length} / 300</span>
          </div>
        </div>

        <label className="flex items-start gap-2.5">
          <button
            onClick={() => setSendLink(!sendLink)}
            className={cn('mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-[5px]', sendLink ? 'bg-ink' : 'border border-line bg-white')}
          >
            {sendLink && <Check className="size-3 text-white" />}
          </button>
          <span className="flex-1">
            <span className="block text-sm font-medium leading-[18px] text-ink">Send my booking link so {r.name.split(' ')[0]} can pick another time</span>
            <span className="block text-xs leading-4 text-[#5f5f69]">They'll see your open times for the next 30 days.</span>
          </span>
        </label>

        <div className="flex items-center gap-2 rounded-[10px] bg-[#f5f6f9] px-3 py-2.5">
          <Wallet className="size-3.5 text-[#353241]" />
          <span className="flex-1 text-xs leading-[17px] text-[#353241]">
            {r.name.split(' ')[0]} gets their {inr(r.price)} back automatically. The slot opens up for others.
          </span>
        </div>

        <div className="flex items-center">
          <span className="flex-1" />
          <button onClick={onClose} className="mr-2.5 h-[42px] rounded-[10px] border border-line bg-white px-[18px] text-sm font-semibold text-ink">
            Cancel
          </button>
          <button onClick={onConfirm} className="h-10 rounded-[10px] bg-[#d94848] px-[18px] text-sm font-semibold text-white">
            Decline request
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------- fan request side panel (C23) ---------- */

function RequestPanel({ r, onClose, onDecline, onAccept }: {
  r: FanRequest
  onClose: () => void
  onDecline: () => void
  onAccept: () => void
}) {
  const Icon = r.type === 'Video' ? Video : Phone
  const first = r.name.split(' ')[0]
  const message = r.note?.replace(/^"|"$/g, '') ?? ''
  return (
    <>
      <div className="fixed inset-0 z-40 bg-[#18171d]/50" onClick={onClose} />
      <div className="fixed bottom-0 right-0 top-0 z-50 flex w-[500px] max-w-full flex-col gap-5 rounded-l-2xl bg-white p-7 shadow-[-8px_0_32px_rgba(0,0,0,0.16)]">
        {/* Head */}
        <div className="flex items-start gap-3.5">
          <Avatar initials={r.initials} src={r.avatar} bg={r.avatarBg} size={52} className="rounded-full" />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="text-[19px] font-semibold leading-[25px] text-ink">{r.name}</p>
            <p className="text-[13px] leading-[17px] text-[#5f5f69]">
              {r.handle} · {r.fanSince ?? r.meta}
            </p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {r.meta && (
                <span className="rounded-full bg-[#f5f6f9] px-2.5 py-1 text-[11px] font-medium text-[#353241]">{r.meta}</span>
              )}
              {r.respondIn && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff4e5] px-2.5 py-1 text-[11px] font-medium text-[#b06810]">
                  <Clock className="size-[11px]" /> Respond in {r.respondIn}
                </span>
              )}
            </div>
          </div>
          <button onClick={onClose} className="text-base text-[#5f5f69]">✕</button>
        </div>

        <div className="h-px bg-line" />

        {/* Details */}
        <div className="flex flex-col gap-3.5">
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-[#f5f6f9]">
              <Icon className="size-[15px] text-[#353241]" />
            </span>
            <div className="flex-1">
              <p className="text-xs leading-4 text-[#5f5f69]">Call</p>
              <p className="text-sm font-semibold text-ink">{r.type} call · {r.minutes} min</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-[#f5f6f9]">
              <Calendar className="size-[15px] text-[#353241]" />
            </span>
            <div className="flex-1">
              <p className="text-xs leading-4 text-[#5f5f69]">When</p>
              <p className="text-sm font-semibold text-ink">{r.when} IST</p>
              {r.conflict && <p className="mt-0.5 text-xs leading-[17px] text-[#8a8a96]">{r.conflict}</p>}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-[#f5f6f9]">
              <Wallet className="size-[15px] text-[#353241]" />
            </span>
            <div className="flex-1">
              <p className="text-xs leading-4 text-[#5f5f69]">Payment</p>
              <p className="text-sm font-semibold text-ink">{inr(r.price)} paid</p>
              <p className="mt-0.5 text-xs leading-[17px] text-[#8a8a96]">
                Held safely until you accept. Refunded to {first} automatically if you decline.
              </p>
            </div>
          </div>
        </div>

        {/* Message */}
        {message && (
          <div className="flex flex-col gap-1.5 rounded-xl bg-[#f5f6f9] px-4 py-3.5">
            <p className="text-xs font-semibold text-[#5f5f69]">Message from {first}</p>
            <p className="text-sm leading-[21px] text-[#353241]">“{message}”</p>
          </div>
        )}

        <div className="flex-1" />

        {/* Footer */}
        <div className="flex items-center gap-2.5 border-t border-line py-2">
          <span className="flex-1" />
          <button
            onClick={onDecline}
            className="flex h-[42px] items-center rounded-[10px] border border-[#d94848] px-[18px] text-sm font-semibold text-[#d94848]"
          >
            Decline
          </button>
          <button
            onClick={onAccept}
            className="flex h-10 items-center rounded-[10px] bg-ink px-[18px] text-sm font-semibold text-white"
          >
            Accept
          </button>
        </div>
      </div>
    </>
  )
}

/* ---------- stats row (C1) ---------- */

const STATS = [
  { label: 'Total live streams', Icon: Radio },
  { label: 'Total video calls', Icon: Video },
  { label: 'Total audio calls', Icon: Phone },
  { label: 'Total bookings', Icon: CalendarCheck },
]

function StatsRow() {
  return (
    <div className="flex gap-6">
      {STATS.map(({ label, Icon }) => (
        <div key={label} className="flex flex-1 flex-col gap-5 rounded-[7px] border border-[#ededed] bg-white px-2.5 pb-6 pt-2.5">
          <div className="flex h-16 items-center gap-3 rounded border border-[#e9e9e9] bg-[#f5f5f5] px-1.5">
            <span className="flex size-[19px] shrink-0 items-center justify-center rounded">
              <Icon className="size-[15px] text-[#353241]" />
            </span>
            <span className="flex flex-col gap-[3px]">
              <span className="text-[15px] leading-[21px] text-[#757575]">{label}</span>
              <span className="text-lg font-semibold leading-[25px] text-black">1,000</span>
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="flex size-[21px] items-center justify-center rounded-sm">
              <TrendingUp className="size-[17px] text-[#339933]" />
            </span>
            <span className="text-base leading-[22px] text-[#339933]">+12 from last week</span>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ---------- next call card (C49 / C48 / C50) ---------- */

const NEXT_CALL: Record<CallState, { countdown: string; btn: string; btnStyle: string; hint: string }> = {
  scheduled: {
    countdown: 'in 2h 15m',
    btn: 'Opens at 3:50 PM',
    btnStyle: 'bg-[#2e2d34] text-[#c8c7d0]',
    hint: 'You can join 10 minutes before the call.',
  },
  join: {
    countdown: 'in 8 min',
    btn: 'Join call',
    btnStyle: 'bg-white text-ink',
    hint: 'Check your camera and mic in the lobby before Kabir joins.',
  },
  live: {
    countdown: 'Started 2 min ago',
    btn: 'Join now',
    btnStyle: 'bg-[#d94848] text-white',
    hint: 'Kabir is waiting for you.',
  },
}

function NextCallCard({ state, onAction }: { state: CallState; onAction: () => void }) {
  const c = upcoming[0]
  const v = NEXT_CALL[state]
  return (
    <div className="flex flex-col gap-3.5 rounded-[14px] bg-ink p-5">
      <div className="flex items-center">
        <span className="rounded-full bg-[#2e2d34] px-2.5 py-1 text-[11px] font-medium text-[#c8c7d0]">Next call</span>
        <span className="flex-1" />
        <span className="text-xs font-medium text-[#c8c7d0]">{v.countdown}</span>
      </div>
      <div className="flex items-center gap-3">
        <Avatar initials={c.initials} src={c.avatar} bg="#2e2d34" size={40} />
        <div>
          <p className="text-[15px] font-semibold text-white">{c.name}</p>
          <p className="text-xs text-[#c8c7d0]">Today · 4:00 PM · Video · 30 min</p>
        </div>
      </div>
      <button
        onClick={onAction}
        className={cn('flex h-[33px] items-center justify-center rounded-[10px] px-3.5 text-[13px] font-semibold', v.btnStyle)}
      >
        {v.btn}
      </button>
      <p className="text-[11px] text-[#8a8a96]">{v.hint}</p>
    </div>
  )
}

/* ---------- upcoming row ---------- */

function UpcomingRow({ c, state, onMore, onJoin }: {
  c: (typeof upcoming)[number]
  state: CallState
  onMore: () => void
  onJoin: () => void
}) {
  const Icon = c.type === 'Video' ? Video : Phone
  const isNext = c.id === upcoming[0].id
  const joinState = isNext ? state : 'scheduled'
  return (
    <div className="flex items-center gap-4 px-5 py-4">
      <div
        className={cn(
          'flex w-14 flex-col items-center rounded-[10px] py-2',
          c.today ? 'bg-ink' : 'bg-[#f5f6f9]',
        )}
      >
        <span className={cn('text-[10px] font-semibold tracking-[0.5px]', c.today ? 'text-[#c8c7d0]' : 'text-[#8a8a96]')}>{c.day}</span>
        <span className={cn('text-lg font-semibold leading-[23px]', c.today ? 'text-white' : 'text-ink')}>{c.dayNum}</span>
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <Avatar initials={c.initials} src={c.avatar} bg={c.avatarBg} size={24} className="rounded-[12px]" />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-ink">{c.name}</p>
          <p className="flex items-center gap-2 text-[13px] text-[#5f5f69]">
            <Icon className="size-[13px]" /> {c.time} · {c.type} · {c.minutes} min · {inr(c.price)}
          </p>
        </div>
      </div>
      {joinState === 'live' ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffebeb] px-2.5 py-1.5">
          <span className="size-1.5 rounded-full bg-[#d94848]" />
          <span className="text-xs font-medium text-[#be2828]">Live</span>
        </span>
      ) : joinState === 'join' ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eafaf0] px-2.5 py-1.5">
          <Clock className="size-3 text-[#2e9260]" />
          <span className="text-xs font-medium text-[#2e9260]">Starts in 8 min</span>
        </span>
      ) : c.startsIn ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 text-xs font-medium text-[#353241]">
          <Clock className="size-3" /> {c.startsIn}
        </span>
      ) : null}
      {joinState === 'scheduled' && !c.startsIn && (
        <button className="flex h-[35px] items-center rounded-[10px] border border-line bg-white px-3.5 text-[13px] font-semibold text-ink">
          Details
        </button>
      )}
      {joinState === 'join' && (
        <button onClick={onJoin} className="flex h-[33px] items-center gap-2 rounded-[10px] bg-ink px-3.5 text-[13px] font-semibold text-white">
          <Video className="size-3.5" /> Join
        </button>
      )}
      {joinState === 'live' && (
        <button onClick={onJoin} className="flex h-[33px] items-center gap-2 rounded-[10px] bg-[#d94848] px-3.5 text-[13px] font-semibold text-white">
          <Video className="size-3.5" /> Join now
        </button>
      )}
      <button onClick={onMore} className="flex size-[34px] items-center justify-center rounded-lg text-base font-bold text-[#353241]">
        ⋯
      </button>
    </div>
  )
}

/* ---------- page ---------- */

export function Bookings() {
  const nav = useNavigate()
  const callState = useApp((s) => s.callState)
  const set = useApp((s) => s.set)
  const introSeen = useApp((s) => s.introSeen)
  const [pending, setPending] = useState<FanRequest[]>(requests)
  const [declining, setDeclining] = useState<FanRequest | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [menuFor, setMenuFor] = useState<string | null>(null)
  const [panelFor, setPanelFor] = useState<FanRequest | null>(null)

  // First-time users see the intro hero before the bookings dashboard.
  useEffect(() => {
    if (!introSeen) nav('/dashboard/intro', { replace: true })
  }, [introSeen, nav])

  const advanceCall = () => {
    if (callState === 'scheduled') set({ callState: 'join' })
    else if (callState === 'join') set({ callState: 'live' })
    else showToast('Joining your call…')
  }

  const showToast = (t: string) => {
    setToast(t)
    setTimeout(() => setToast(null), 4000)
  }

  const accept = (r: FanRequest) => {
    setPending((p) => p.filter((x) => x.id !== r.id))
    showToast(`Request accepted · ${r.name.split(' ')[0]}'s slot is confirmed`)
  }
  const decline = (r: FanRequest) => {
    setPending((p) => p.filter((x) => x.id !== r.id))
    setDeclining(null)
    showToast(`Request declined · ${r.name.split(' ')[0]} is refunded ${inr(r.price)}`)
  }

  return (
    <AppShell active="Bookings">
      <div className={cn('flex min-h-screen flex-col px-10 pb-12 pt-8', panelFor ? 'gap-6' : 'gap-8')}>
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-ink">Bookings</h1>
            <p className="mt-1 text-sm text-[#5f5f69]">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
          </div>
          <button
            onClick={() => nav('/availability')}
            className="flex h-[42px] items-center gap-2 rounded-[10px] border border-line bg-white px-[18px] text-sm font-semibold text-ink"
          >
            <Calendar className="size-4" /> Manage availability &amp; Pricing
          </button>
          <button className="flex h-10 items-center gap-2 rounded-[10px] bg-ink px-[18px] text-sm font-semibold text-white">
            <Handshake className="size-4" /> Schedule a brand call
          </button>
        </div>

        {/* Stats row + divider (hidden while the request panel is open — C23) */}
        {!panelFor && (
          <>
            <StatsRow />
            <div className="h-px bg-[#ededed]" />
          </>
        )}

        <div className="flex gap-6">
          {/* Left column */}
          <div className="flex w-[736px] shrink-0 flex-col gap-6">
            {/* Past calls link */}
            <div className="flex items-center">
              <span className="flex-1" />
              <button className="flex items-center gap-1 text-sm font-medium text-[#353241]">
                Past calls <ChevronRight className="size-3" />
              </button>
            </div>

            {/* Needs response */}
            <section className="flex flex-col gap-3">
              <SectionHead label="Needs your response" count={pending.length} note="Unanswered requests expire after 48h, or 2h before the call" />
              {pending.length === 0 && (
                <div className="rounded-[14px] border border-line p-8 text-center text-sm text-[#8a8a96]">
                  No pending requests right now.
                </div>
              )}
              {pending.map((r) => (
                <RequestCard
                  key={r.id}
                  r={r}
                  selected={panelFor?.id === r.id}
                  onDetails={() => setPanelFor(r)}
                  onAccept={() => accept(r)}
                  onDecline={() => setDeclining(r)}
                />
              ))}
            </section>

            {/* Upcoming */}
            <section className="flex flex-col gap-3">
              <SectionHead label="Upcoming" count={upcoming.length} />
              <div className="overflow-hidden rounded-[14px] border border-line">
                {upcoming.map((c, i) => (
                  <div key={c.id}>
                    {i > 0 && <div className="h-px bg-line" />}
                    <UpcomingRow
                      c={c}
                      state={callState}
                      onMore={() => setMenuFor(menuFor === c.id ? null : c.id)}
                      onJoin={advanceCall}
                    />
                    {menuFor === c.id && (
                      <div className="relative px-5 pb-3">
                        <div className="absolute right-6 top-0 w-[200px] rounded-xl border border-line bg-[#e5484d] p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.16)]">
                          <button onClick={() => setMenuFor(null)} className="flex h-[35px] w-full items-center rounded-lg px-2.5 text-[13px] font-medium text-white">
                            Cancel call
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right column */}
          <div className="flex w-[340px] shrink-0 flex-col gap-4">
            {panelFor && (
              <>
                {/* Stats (C23 side-panel state) */}
                <div className="flex gap-4">
                  <div className="flex flex-1 flex-col gap-2 rounded-[14px] border border-line p-3">
                    <span className="flex items-center gap-2 text-[13px] font-medium text-[#5f5f69]">
                      <Bell className="size-4" /> Needs your response
                    </span>
                    <span className="text-2xl font-semibold text-ink">0{pending.length}</span>
                    <span className="text-xs text-[#8a8a96]">2 from fans · 2 from brands</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 rounded-[14px] border border-line p-3">
                    <span className="flex items-center gap-2 text-[13px] font-medium text-[#5f5f69]">
                      <Calendar className="size-4" /> Upcoming this week
                    </span>
                    <span className="text-2xl font-semibold text-ink">0{upcoming.length}</span>
                    <span className="text-xs text-[#8a8a96]">Next: Today, 4:00 PM</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 rounded-[14px] border border-line p-5">
                  <span className="flex items-center gap-2 text-[13px] font-medium text-[#5f5f69]">
                    <Wallet className="size-4" /> Earned from calls · Oct
                  </span>
                  <span className="text-2xl font-semibold text-ink">₹24,300</span>
                  <span className="text-xs text-[#8a8a96]">+18% vs September</span>
                </div>
              </>
            )}

            {/* Next call */}
            <NextCallCard state={callState} onAction={advanceCall} />

            {/* AI banner */}
            <div className="flex items-center gap-3 rounded-xl border border-line px-4 py-3">
              <Sparkles className="size-4 shrink-0 text-ink" />
              <p className="flex-1 text-[13px] font-medium leading-[17px] text-ink">Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
              <button className="flex items-center gap-1 text-[13px] font-semibold text-ink">
                View all <ChevronRight className="size-3" />
              </button>
            </div>

            {/* Booking link */}
            {!panelFor && (
              <div className="flex flex-col gap-3 rounded-[14px] border border-line p-5">
                <p className="text-sm font-semibold text-ink">Your booking link</p>
                <p className="text-xs leading-[17px] text-[#5f5f69]">
                  One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us who they are when booking.
                </p>
                <div className="flex h-[47px] items-center gap-2 rounded-[10px] bg-[#f5f6f9] py-1.5 pl-3 pr-1.5">
                  <Link2 className="size-3.5 text-[#5f5f69]" />
                  <span className="flex-1 text-[13px] font-medium text-ink">creator.link/aisha</span>
                  <button className="flex h-[35px] items-center rounded-[10px] border border-line bg-white px-3.5 text-[13px] font-semibold text-ink">Copy</button>
                </div>
                <button className="flex items-center gap-1 text-xs font-medium text-[#353241]">
                  <ArrowUpRight className="size-3" /> Preview booking page
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fan request side panel */}
      {panelFor && (
        <RequestPanel
          r={panelFor}
          onClose={() => setPanelFor(null)}
          onDecline={() => { setPanelFor(null); setDeclining(panelFor) }}
          onAccept={() => { accept(panelFor); setPanelFor(null) }}
        />
      )}

      {/* Decline modal */}
      {declining && <DeclineModal r={declining} onClose={() => setDeclining(null)} onConfirm={() => decline(declining)} />}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex h-[41px] -translate-x-1/2 items-center gap-3 rounded-xl bg-[#1a9e58] px-4 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
          <Check className="size-4 text-white" />
          <span className="text-[13px] font-medium text-white">{toast}</span>
          <button className="text-[13px] font-bold text-white">Undo</button>
        </div>
      )}

      {/* Call notification (C51 / C51b) */}
      <CallNotification onAction={advanceCall} />
    </AppShell>
  )
}

/* ---------- first-time intro (C0) ---------- */

export function BookingsIntro() {
  const nav = useNavigate()
  const set = useApp((s) => s.set)
  useEffect(() => {
    set({ introSeen: true })
  }, [set])
  return (
    <AppShell active="Bookings">
      <div className="flex min-h-screen flex-col gap-5 px-10 pb-12 pt-10">
        <div>
          <h1 className="text-[28px] font-semibold text-ink">Bookings</h1>
          <p className="mt-1 text-sm text-[#5f5f69]">Get booked for 1:1 calls by fans and brands.</p>
        </div>

        {/* Hero */}
        <div className="flex items-center gap-10 rounded-3xl bg-ink px-14 py-[52px]">
          <div className="flex flex-1 flex-col gap-[18px]">
            <span className="text-xs font-semibold uppercase tracking-[2px] text-[#aaa8b4]">Bookings · 1:1 calls</span>
            <h2 className="text-[38px] font-semibold leading-[46px] text-white">
              Get paid for your time,
              <br />
              and let brands come to you
            </h2>
            <p className="max-w-[520px] text-base leading-[25px] text-[#c8c7d0]">
              Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.
            </p>
            <div>
              <button
                onClick={() => nav('/availability')}
                className="flex h-12 items-center gap-2 rounded-xl bg-white px-[22px] text-[15px] font-semibold text-ink"
              >
                Set up bookings <ArrowUpRight className="size-4" />
              </button>
            </div>
            <p className="text-[13px] text-[#9695a0]">Takes about 3 minutes. Nothing goes live until you share your link.</p>
          </div>
          {/* Visual */}
          <div className="relative h-[300px] w-[360px] shrink-0">
            <div className="absolute -top-[60px] left-5 size-[420px] rounded-full border-[1.5px] border-white" />
            <div className="absolute left-20 top-0 size-[300px] rounded-full border-[1.5px] border-white" />
            <div className="absolute left-[140px] top-[60px] size-[180px] rounded-full border-[1.5px] border-white" />
            <div className="absolute left-10 top-24 w-[265px] rounded-[14px] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
              <div className="flex items-center gap-2">
                <Avatar initials="P" size={25} className="rounded-[12px]" />
                <div className="flex-1">
                  <p className="text-[13px] font-semibold text-ink">Priya Sharma</p>
                  <p className="text-[11px] text-[#5f5f69]">Video · 30 min · Thu 4:00 PM</p>
                </div>
                <span className="text-[13px] font-semibold text-ink">₹1,500</span>
              </div>
              <div className="mt-2.5 flex gap-1.5">
                <button className="flex h-[41px] flex-1 items-center justify-center rounded-[10px] border border-line text-[13px] font-semibold text-ink">Decline</button>
                <button className="flex h-[39px] flex-1 items-center justify-center rounded-[10px] bg-ink text-[13px] font-semibold text-white">Accept</button>
              </div>
            </div>
            <div className="absolute bottom-5 right-6 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
              <Handshake className="size-3 text-ink" />
              <span className="text-[11px] font-semibold text-ink">Nike wants a collab call</span>
            </div>
          </div>
        </div>

        {/* Get started */}
        <div className="rounded-[20px] border border-line">
          <div className="flex items-center gap-2.5 border-b border-line px-7 py-[18px]">
            <span className="text-xs font-semibold uppercase tracking-[0.13em] text-[#5f5f69]">Get started · 2 steps + 1 optional</span>
            <span className="flex-1" />
            <span className="flex items-center gap-1">
              <span className="h-1 w-7 rounded-sm bg-line" />
              <span className="h-1 w-7 rounded-sm bg-line" />
            </span>
            <span className="text-xs font-medium text-[#5f5f69]">0 of 2 done</span>
          </div>
          <div className="flex">
            {[
              { n: '1', title: 'Set your hours & prices', desc: 'Pick when people can book you and what each call costs — all on one page.', btn: 'Set hours & prices', icon: Calendar, to: '/availability' },
              { n: '2', title: 'Let AI take brand calls', desc: 'Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.', btn: 'Set up agent', icon: Sparkles, optional: true, to: '/dashboard' },
            ].map((s, i) => (
              <div key={s.n} className={cn('flex flex-1 flex-col items-start gap-2.5 px-7 pb-7 pt-6', i === 0 && 'border-r border-line')}>
                <span className="flex size-[30px] items-center justify-center rounded-lg bg-[#f5f6f9] text-[13px] font-semibold text-[#353241]">{s.n}</span>
                <p className="flex items-center gap-2 text-[17px] font-semibold leading-[22px] text-ink">
                  {s.title}
                  {'optional' in s && s.optional && (
                    <span className="rounded-full bg-[#f5f6f9] px-2.5 py-1 text-[11px] font-medium text-[#353241]">Optional</span>
                  )}
                </p>
                <p className="text-sm leading-[21px] text-[#5f5f69]">{s.desc}</p>
                <span className="flex-1" />
                <button onClick={() => nav(s.to)} className="flex h-[33px] items-center gap-2 rounded-[10px] bg-ink px-3.5 text-[13px] font-semibold text-white">
                  <s.icon className="size-3.5" /> {s.btn}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
