import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Globe,
  Phone,
  Plus,
  Shield,
  TriangleAlert,
  Video,
  X,
} from 'lucide-react'
import { AppShell } from '@/components/AppShell'
import { weeklyHours, type DayHours } from '@/lib/data'
import { cn } from '@/lib/utils'

/* ---------- helpers ---------- */

const TIMES: string[] = (() => {
  const out: string[] = []
  for (let h = 8; h <= 22; h++) {
    for (const m of [0, 30]) {
      const suffix = h >= 12 ? 'PM' : 'AM'
      const hh = h % 12 === 0 ? 12 : h % 12
      out.push(`${hh}:${String(m).padStart(2, '0')} ${suffix}`)
    }
  }
  return out
})()

const TIME_INDEX = new Map(TIMES.map((t, i) => [t, i]))

const TIMEZONES = ['Asia/Kolkata (IST)', 'America/New_York (EST)', 'Europe/London (GMT)', 'Asia/Dubai (GST)']

const DOW_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const dayShort = (name: string) => {
  const i = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].indexOf(name)
  return i >= 0 ? DOW_SHORT[i] : name
}

function usedTimes(blocks: string[]): Set<number> {
  const used = new Set<number>()
  for (const b of blocks) {
    const [a, z] = b.split('–').map((s) => s.trim())
    const i = TIME_INDEX.get(a)
    const j = TIME_INDEX.get(z)
    if (i !== undefined && j !== undefined) for (let k = i; k <= j; k++) used.add(k)
  }
  return used
}

const sameBlocks = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i])

/* ---------- time picker (custom dropdown like Figma) ---------- */

function TimePick({ value, used, onChange }: { value: string; used: Set<number>; onChange: (t: string) => void }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex h-[34px] w-[92px] items-center justify-between rounded-lg border border-ink bg-white px-2.5 text-[13px] font-medium text-ink"
      >
        {value}
        <ChevronDown className="size-3 text-[#5f5f69]" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-9 z-40 flex max-h-[220px] w-[190px] flex-col gap-0.5 overflow-y-auto rounded-[10px] border border-[#e6e3de] bg-white p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.14)]">
            {TIMES.map((t) => {
              const idx = TIME_INDEX.get(t)!
              const disabled = used.has(idx) && t !== value
              return (
                <button
                  key={t}
                  disabled={disabled}
                  onClick={() => { onChange(t); setOpen(false) }}
                  className={cn(
                    'flex h-8 items-center rounded-md px-2.5 text-left text-[13px]',
                    t === value ? 'bg-[#f5f6f9] font-semibold text-ink' : disabled ? 'text-[#bebdc4]' : 'font-medium text-[#353241]',
                  )}
                >
                  {t}
                </button>
              )
            })}
            <p className="px-2.5 pb-1 pt-1.5 text-[11px] leading-4 text-[#8a8a96]">Times already in your hours are greyed out.</p>
          </div>
        </>
      )}
    </div>
  )
}

/* ---------- new block editor (C25) ---------- */

function NewBlockEditor({ day, onAdd, onCancel }: { day: DayHours; onAdd: (block: string) => void; onCancel: () => void }) {
  const [start, setStart] = useState('7:00 PM')
  const [end, setEnd] = useState('9:00 PM')
  const used = usedTimes(day.blocks)
  return (
    <div className="flex w-fit items-center gap-1.5 rounded-[10px] bg-[#f3f2f0] p-1.5">
      <TimePick value={start} used={used} onChange={setStart} />
      <span className="text-[13px] text-[#5f5f69]">–</span>
      <TimePick value={end} used={used} onChange={setEnd} />
      <button
        onClick={() => onAdd(`${start} – ${end}`)}
        className="flex size-7 items-center justify-center rounded-lg bg-ink"
      >
        <Check className="size-3.5 text-white" />
      </button>
      <button onClick={onCancel} className="flex size-7 items-center justify-center rounded-lg border border-[#e6e3de]">
        <X className="size-3.5 text-[#5f5f69]" />
      </button>
    </div>
  )
}

/* ---------- copy-hours popover (C26 / C26b) ---------- */

function CopyPopover({ day, blocks, days, onApply, onClose }: {
  day: DayHours
  blocks: string[]
  days: DayHours[]
  onApply: (targets: string[]) => void
  onClose: () => void
}) {
  const [sel, setSel] = useState<Set<string>>(new Set())
  const others = days.filter((d) => d.day !== day.day)
  const sameDays = others.filter((d) => d.enabled && sameBlocks(d.blocks, blocks))

  const toggle = (name: string) =>
    setSel((s) => {
      const n = new Set(s)
      n.has(name) ? n.delete(name) : n.add(name)
      return n
    })

  return (
    <div className="absolute right-0 top-11 z-30 flex w-[280px] flex-col gap-2.5 rounded-xl border border-[#e6e3de] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.16)]">
      <div>
        <p className="text-sm font-semibold text-ink">Copy {day.day}'s hours to</p>
        <p className="mt-1 text-xs leading-4 text-[#5f5f69]">{blocks.join(', ')}</p>
      </div>
      {sameDays.length > 0 && (
        <div className="flex items-start gap-1.5 rounded-lg bg-[#f3f2f0] px-2.5 py-2">
          <p className="text-xs leading-4 text-[#353241]">
            {sameDays.map((d) => dayShort(d.day)).join(', ')} already have{sameDays.length === 1 ? 's' : ''} these hours — nothing to copy there.
          </p>
        </div>
      )}
      {others.map((d) => {
        const same = d.enabled && sameBlocks(d.blocks, blocks)
        const on = sel.has(d.day)
        return (
          <button
            key={d.day}
            disabled={same}
            onClick={() => toggle(d.day)}
            className={cn('flex items-center gap-2.5', same && 'cursor-default')}
          >
            <span className={cn('flex size-[18px] items-center justify-center rounded-[5px]', on ? 'bg-ink' : 'border border-[#d8d5cf] bg-[#f3f2f0]')}>
              {on && <Check className="size-3 text-white" />}
            </span>
            <span className={cn('flex-1 text-left text-[13px] font-medium', same ? 'text-[#8a8a96]' : 'text-[#353241]')}>{d.day}</span>
            {same ? (
              <span className="text-[11px] font-medium text-[#8a8a96]">Same hours</span>
            ) : !d.enabled ? (
              <span className="text-[11px] font-medium text-[#8a8a96]">Turns it on</span>
            ) : null}
          </button>
        )
      })}
      <p className="text-[11px] leading-4 text-[#8a8a96]">Replaces the hours on the days you pick.</p>
      <div className="flex items-center justify-end gap-2.5">
        <button onClick={onClose} className="h-[35px] rounded-[10px] border border-[#e6e3de] px-3.5 text-[13px] font-semibold text-ink">Cancel</button>
        <button
          onClick={() => onApply([...sel])}
          disabled={!sel.size}
          className="h-[33px] rounded-[10px] bg-ink px-3.5 text-[13px] font-semibold text-white disabled:bg-disabled disabled:text-disabled-text"
        >
          {sel.size === 1 ? `Copy to ${[...sel][0]}` : `Copy to ${sel.size} days`}
        </button>
      </div>
    </div>
  )
}

/* ---------- add unavailable-days modal ---------- */

function UnavailableModal({ onClose, onAdd }: { onClose: () => void; onAdd: (range: string) => void }) {
  const [range] = useState<[number, number] | null>([19, 22])
  const days = useMemo(() => {
    const cells: ({ d: number } | null)[] = []
    for (let i = 0; i < 3; i++) cells.push(null)
    for (let d = 1; d <= 31; d++) cells.push({ d })
    while (cells.length % 7) cells.push(null)
    return cells
  }, [])
  const inRange = (d: number) => range && d >= range[0] && d <= range[1]
  const isEdge = (d: number, edge: 'l' | 'r') => range && (edge === 'l' ? d === range[0] : d === range[1])

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-[#18171d]/50 p-6 pt-14">
      <div className="flex w-[560px] max-w-full flex-col gap-[18px] rounded-[18px] bg-white p-7 shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-ink">Add unavailable days</h2>
            <p className="mt-1 text-[13px] text-[#5f5f69]">Pick the days you're not available. No one can book you on these days.</p>
          </div>
          <button onClick={onClose} className="text-[15px] text-[#5f5f69]">✕</button>
        </div>

        <div className="rounded-xl border border-[#e6e3de] p-4">
          <div className="mb-1.5 flex items-center">
            <ChevronLeft className="size-3.5 text-[#5f5f69]" />
            <span className="flex-1 text-center text-sm font-semibold text-ink">October 2026</span>
            <ChevronRight className="size-3.5 text-[#5f5f69]" />
          </div>
          <div className="grid grid-cols-7">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
              <span key={d} className="flex h-6 items-center justify-center text-[11px] font-medium text-[#8a8a96]">{d}</span>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {days.map((c, i) => {
              if (!c) return <span key={i} className="flex h-9 items-center justify-center" />
              const sel = !!inRange(c.d)
              const past = c.d < 12
              return (
                <span
                  key={i}
                  className={cn(
                    'flex h-9 items-center justify-center text-[13px]',
                    sel ? 'bg-ink font-semibold text-white' : past ? 'text-[#bebdc4]' : 'text-[#8a8a96]',
                    sel && isEdge(c.d, 'l') && 'rounded-l-lg',
                    sel && isEdge(c.d, 'r') && 'rounded-r-lg',
                  )}
                >
                  {c.d}
                </span>
              )
            })}
          </div>
          <p className="mt-2 text-[11px] text-[#8a8a96]">Oct 15–18 is already unavailable (Travelling)</p>
        </div>

        <div className="flex items-center gap-2 rounded-[10px] bg-[#f3f2f0] px-3 py-2.5">
          <Calendar className="size-3.5 text-[#353241]" />
          <span className="flex-1 text-[13px] font-semibold text-ink">Tue, Oct 20 – Thu, Oct 22 · 3 days unavailable</span>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold text-[#353241]">Note for yourself (optional)</span>
          <input defaultValue="Goa shoot" className="h-10 rounded-[10px] border border-[#e6e3de] px-3 text-sm text-ink outline-none" />
        </div>

        <div className="flex flex-col gap-2.5 rounded-xl bg-[#fff4e5] p-3.5">
          <div className="flex items-center gap-2">
            <TriangleAlert className="size-3.5 text-[#b06810]" />
            <span className="text-[13px] font-semibold text-[#b06810]">2 booked calls fall on these days</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-ink">Ananya Rao</span>
            <span className="text-[#5f5f69]">Wed, Oct 21 · 6:00 PM · Voice</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-ink">Mamaearth</span>
            <span className="text-[#5f5f69]">Thu, Oct 22 · 2:00 PM · Video</span>
          </div>
          <p className="text-[13px] leading-[19px] text-[#b06810]">
            These calls stay booked. If you can't make one, cancel it from Upcoming — they'll get your booking link to pick another time.
          </p>
        </div>

        <div className="flex items-center">
          <span className="flex-1" />
          <button onClick={onClose} className="mr-2.5 h-[42px] rounded-[10px] border border-[#e6e3de] px-[18px] text-sm font-semibold text-ink">Cancel</button>
          <button onClick={() => { onAdd('Oct 20–22'); onClose() }} className="h-10 rounded-[10px] bg-ink px-[18px] text-sm font-semibold text-white">
            Add unavailable days
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------- unsaved modal (C41 / C42) ---------- */

function UnsavedModal({ context, onDiscard, onSave, onKeep }: {
  context: 'tab' | 'leave'
  onDiscard: () => void
  onSave: () => void
  onKeep: () => void
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/50 p-6">
      <div className="flex w-[440px] max-w-full flex-col gap-3.5 rounded-[18px] bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
        <h2 className="text-lg font-semibold text-ink">Save changes to availability?</h2>
        <p className="text-sm leading-[21px] text-[#5f5f69]">
          {context === 'tab'
            ? "You changed your weekly hours. Save them before you switch to Pricing, or they'll be lost."
            : "You changed your weekly hours. Save them before you leave, or they'll be lost."}
        </p>
        <div className="flex gap-2.5">
          <button onClick={onDiscard} className="h-[42px] flex-1 rounded-[10px] border border-line bg-white text-sm font-semibold text-ink">Discard</button>
          <button onClick={onSave} className="flex h-10 flex-1 items-center justify-center rounded-[10px] bg-ink text-sm font-semibold text-white">Save availability</button>
        </div>
        <button onClick={onKeep} className="text-center text-[13px] font-semibold text-[#353241]">
          {context === 'tab' ? 'Stay on Availability' : 'Keep editing'}
        </button>
      </div>
    </div>
  )
}

/* ---------- page ---------- */

export function Availability() {
  const nav = useNavigate()
  const [tab, setTab] = useState<'availability' | 'pricing'>('availability')
  const [days, setDays] = useState<DayHours[]>(weeklyHours)
  const [dirty, setDirty] = useState(false)
  const [adding, setAdding] = useState<number | null>(null)
  const [copyFor, setCopyFor] = useState<number | null>(null)
  const [unavailOpen, setUnavailOpen] = useState(false)
  const [unsaved, setUnsaved] = useState<null | { context: 'tab' | 'leave'; run: () => void }>(null)
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState(false)
  const [tz, setTz] = useState(TIMEZONES[0])

  const mutate = (fn: (d: DayHours[]) => DayHours[]) => {
    setDays(fn)
    setDirty(true)
  }

  const save = (after?: () => void) => {
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      setDirty(false)
      setToast(true)
      setTimeout(() => setToast(false), 3500)
      after?.()
    }, 900)
  }

  const guard = (context: 'tab' | 'leave', run: () => void) => {
    if (dirty) setUnsaved({ context, run })
    else run()
  }

  const goBack = () => guard('leave', () => nav('/dashboard'))

  return (
    <AppShell active="Bookings" lightSidebar>
      <div className="flex min-h-screen flex-col gap-6 px-10 pb-24 pt-7">
        {/* Back */}
        <button onClick={goBack} className="flex w-fit items-center gap-1.5 text-[13px] font-medium text-[#5f5f69]">
          <ArrowLeft className="size-3.5" /> Bookings
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-ink">Availability &amp; pricing</h1>
            <p className="mt-1 text-sm text-[#5f5f69]">Set when people can book you, and what your calls cost.</p>
          </div>
          <div className="relative flex h-[39px] w-[180px] items-center gap-2 rounded-[10px] border border-[#e6e3de] bg-white px-3.5">
            <Globe className="size-3.5 text-[#5f5f69]" />
            <select value={tz} onChange={(e) => setTz(e.target.value)} className="w-full appearance-none bg-transparent text-[13px] font-medium text-[#353241] outline-none">
              {TIMEZONES.map((t) => <option key={t}>{t}</option>)}
            </select>
            <ChevronDown className="size-3 text-[#5f5f69]" />
          </div>
          <button
            onClick={() => (dirty || saving ? save() : nav('/dashboard'))}
            className={cn(
              'flex h-10 items-center rounded-[10px] px-[18px] text-sm font-semibold',
              dirty || saving ? 'bg-[#353241] text-white' : 'bg-[#eceae7] text-[#a09fa8]',
            )}
          >
            {saving ? 'Saving…' : 'Save availability'}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex h-[46px] w-[253px] items-center gap-1 rounded-xl border border-[#e6e3de] bg-white p-1">
          <button
            onClick={() => {
              if (tab !== 'availability') guard('tab', () => setTab('availability'))
            }}
            className={cn('flex h-9 flex-1 items-center justify-center gap-2 rounded-[9px]', tab === 'availability' ? 'bg-ink' : '')}
          >
            <Calendar className={cn('size-[15px]', tab === 'availability' ? 'text-white' : 'text-[#5f5f69]')} />
            <span className={cn('text-sm', tab === 'availability' ? 'font-semibold text-white' : 'font-medium text-[#5f5f69]')}>Availability</span>
          </button>
          <button
            onClick={() => {
              if (tab !== 'pricing') guard('tab', () => setTab('pricing'))
            }}
            className={cn('flex h-9 flex-1 items-center justify-center gap-2 rounded-[9px]', tab === 'pricing' ? 'bg-ink' : '')}
          >
            <CircleDollarSign className={cn('size-[15px]', tab === 'pricing' ? 'text-white' : 'text-[#5f5f69]')} />
            <span className={cn('text-sm', tab === 'pricing' ? 'font-semibold text-white' : 'font-medium text-[#5f5f69]')}>Pricing</span>
          </button>
        </div>

        {tab === 'availability' ? (
          <div className="flex gap-6">
            {/* Weekly hours */}
            <div className="flex min-w-0 flex-1 flex-col gap-[18px] rounded-[14px] border border-[#e6e3de] p-6">
              <div>
                <h2 className="text-base font-semibold text-ink">Weekly hours</h2>
                <p className="mt-1 text-[13px] leading-[18px] text-[#5f5f69]">
                  Set when you're free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent's hours while it's on.
                </p>
              </div>

              <div className="relative flex flex-col">
                {days.map((d, i) => (
                  <div key={d.day}>
                    {i > 0 && <div className="h-px bg-[#e6e3de]" />}
                    <div className="relative flex items-center gap-4 py-3">
                      {/* checkbox */}
                      <button
                        onClick={() => mutate((ds) => ds.map((x, j) => (j === i ? { ...x, enabled: !x.enabled } : x)))}
                        className={cn('flex size-5 shrink-0 items-center justify-center rounded-[5px]', d.enabled ? 'bg-ink' : 'border border-[#d8d5cf] bg-white')}
                      >
                        {d.enabled && <Check className="size-3.5 text-white" />}
                      </button>
                      <span className={cn('w-[100px] shrink-0 text-sm', d.enabled ? 'font-semibold text-ink' : 'font-medium text-[#8a8a96]')}>{d.day}</span>

                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <div className="flex items-center gap-2">
                          {d.enabled ? (
                            <>
                              {d.blocks.map((b, bi) => (
                                <span key={bi} className="flex h-[33px] items-center rounded-lg border border-[#d8d5cf] bg-white px-3 text-[13px] font-medium text-ink">
                                  {b}
                                </span>
                              ))}
                              <button
                                onClick={() => setAdding(adding === i ? null : i)}
                                className="flex size-[30px] items-center justify-center rounded-lg border border-[#e6e3de] text-[#353241]"
                              >
                                <Plus className="size-4" />
                              </button>
                            </>
                          ) : (
                            <span className="text-[13px] text-[#8a8a96]">Unavailable</span>
                          )}
                        </div>
                        {adding === i && d.enabled && (
                          <NewBlockEditor
                            day={d}
                            onCancel={() => setAdding(null)}
                            onAdd={(block) => {
                              mutate((ds) => ds.map((x, j) => (j === i ? { ...x, blocks: [...x.blocks, block] } : x)))
                              setAdding(null)
                            }}
                          />
                        )}
                      </div>

                      <button
                        onClick={() => setCopyFor(copyFor === i ? null : i)}
                        className="shrink-0 text-xs font-medium text-[#8a8a96]"
                      >
                        Copy
                      </button>
                    </div>
                    {copyFor === i && (
                      <CopyPopover
                        day={d}
                        blocks={d.blocks}
                        days={days}
                        onClose={() => setCopyFor(null)}
                        onApply={(targets) => {
                          mutate((ds) => ds.map((x) => (targets.includes(x.day) ? { ...x, enabled: true, blocks: d.blocks } : x)))
                          setCopyFor(null)
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Approval note */}
              <div className="flex items-start gap-2.5 rounded-[10px] bg-[#f3f2f0] px-3.5 py-3">
                <Shield className="mt-0.5 size-3.5 shrink-0 text-[#353241]" />
                <p className="text-xs leading-[18px] text-[#353241]">
                  Changes to your hours only apply to new bookings — calls already booked won't change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
                </p>
              </div>
            </div>

            {/* Right column */}
            <div className="flex w-[360px] shrink-0 flex-col gap-5">
              {/* Unavailable days */}
              <div className="flex flex-col gap-3 rounded-[14px] border border-[#e6e3de] p-5">
                <div>
                  <h3 className="text-[15px] font-semibold text-ink">Unavailable days</h3>
                  <p className="mt-1 text-xs leading-4 text-[#5f5f69]">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
                </div>
                <div className="flex items-center gap-3 rounded-[10px] bg-[#f3f2f0] px-3 py-2.5">
                  <div className="flex w-11 flex-col items-center">
                    <span className="text-[10px] font-semibold text-[#8a8a96]">OCT</span>
                    <span className="text-[15px] font-semibold text-ink">15–18</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-[13px] font-semibold text-ink">Travelling</p>
                    <p className="text-xs text-[#5f5f69]">Unavailable all day</p>
                  </div>
                  <button onClick={() => setDirty(true)} className="text-xs text-[#8a8a96]">✕</button>
                </div>
                <button
                  onClick={() => setUnavailOpen(true)}
                  className="flex h-[35px] items-center justify-center rounded-[10px] border border-[#e6e3de] text-[13px] font-semibold text-ink"
                >
                  Add unavailable days
                </button>
              </div>

              {/* Booking rules */}
              <div className="flex flex-col gap-3.5 rounded-[14px] border border-[#e6e3de] p-5">
                <div>
                  <h3 className="text-[15px] font-semibold text-ink">Booking rules</h3>
                  <p className="mt-1 text-xs text-[#5f5f69]">Recommended settings — most creators keep these.</p>
                </div>
                {[
                  ['Break between calls', '15 min'],
                  ['Notice before a booking', '24 hours'],
                  ['Book up to', '30 days ahead'],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between">
                    <span className="text-[13px] font-medium text-[#353241]">{k}</span>
                    <span className="flex items-center gap-1.5 rounded-lg bg-[#f3f2f0] px-2.5 py-[7px] text-[13px] font-medium text-ink">
                      {v} <ChevronDown className="size-3 text-[#5f5f69]" />
                    </span>
                  </div>
                ))}
                <button className="text-left text-xs text-[#353241]">Reset</button>
              </div>
            </div>
          </div>
        ) : (
          /* Pricing tab */
          <div className="flex min-w-0 flex-1 flex-col gap-5">
            <div className="flex flex-col gap-[18px] rounded-[14px] border border-[#e6e3de] p-6">
              <div>
                <h2 className="text-base font-semibold text-ink">Call pricing</h2>
                <p className="mt-1 text-[13px] leading-[18px] text-[#5f5f69]">What fans pay when they book you. You keep 80% — the rest covers payment processing.</p>
              </div>
              {[
                { type: 'Video call', mins: '30 min', price: '₹1,500', Icon: Video },
                { type: 'Voice call', mins: '15 min', price: '₹800', Icon: Phone },
              ].map((r) => (
                <div key={r.type} className="flex items-center gap-3 rounded-xl border border-[#e6e3de] p-4">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-[#f5f6f9] text-[#353241]">
                    <r.Icon className="size-4" />
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-ink">{r.type}</p>
                    <p className="text-xs text-[#5f5f69]">{r.mins}</p>
                  </div>
                  <span className="text-sm font-semibold text-ink">{r.price}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3 rounded-[14px] border border-[#e6e3de] p-5">
              <h3 className="text-sm font-semibold text-ink">Brand call rates</h3>
              <p className="text-[13px] leading-[18px] text-[#5f5f69]">Brand calls are quoted by your AI agent based on brief scope. You approve every booking.</p>
            </div>
          </div>
        )}
      </div>

      {/* Modals & toast */}
      {unavailOpen && <UnavailableModal onClose={() => setUnavailOpen(false)} onAdd={() => setDirty(true)} />}
      {unsaved && (
        <UnsavedModal
          context={unsaved.context}
          onKeep={() => setUnsaved(null)}
          onDiscard={() => {
            const run = unsaved.run
            setUnsaved(null)
            setDirty(false)
            run()
          }}
          onSave={() => {
            const run = unsaved.run
            setUnsaved(null)
            save(run)
          }}
        />
      )}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex h-[41px] -translate-x-1/2 items-center gap-3 rounded-xl bg-[#2e9260] px-4 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
          <Check className="size-4 text-white" />
          <span className="text-[13px] font-medium text-white">Availability saved · Your booked calls stay as they are</span>
        </div>
      )}
    </AppShell>
  )
}
