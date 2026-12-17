import { useEffect, useState } from 'react'
import { Video } from 'lucide-react'
import { Avatar } from '@/components/bits'
import { upcoming } from '@/lib/data'
import { useApp } from '@/store/app'

const REAPPEAR_MS = 3000

export function CallNotification({ onAction }: { onAction?: () => void }) {
  const callState = useApp((s) => s.callState)
  const set = useApp((s) => s.set)
  const [show, setShow] = useState(false)
  const [closedCount, setClosedCount] = useState(0)
  const [joining, setJoining] = useState(false)

  // Appears 3s after mount, and again 3s after every close.
  useEffect(() => {
    if (show) return
    const t = setTimeout(() => setShow(true), REAPPEAR_MS)
    return () => clearTimeout(t)
  }, [show, closedCount])

  const close = () => {
    setShow(false)
    setClosedCount((c) => c + 1)
  }

  const advance = () => {
    if (onAction) return onAction()
    if (callState === 'scheduled') set({ callState: 'join' })
    else if (callState === 'join') set({ callState: 'live' })
    else {
      setJoining(true)
      setTimeout(() => setJoining(false), 4000)
    }
  }

  return (
    <>
      {joining && (
        <div className="fixed bottom-6 left-1/2 z-50 flex h-[41px] -translate-x-1/2 items-center gap-3 rounded-xl bg-ink px-4 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
          <Video className="size-4 text-white" />
          <span className="text-[13px] font-medium text-white">Joining your call…</span>
        </div>
      )}
      {show && (
        <div className="fixed right-6 top-6 z-40 flex w-[360px] flex-col gap-3 rounded-2xl border border-line bg-white p-4 shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
          <div className="flex items-start gap-3">
            <Avatar initials={upcoming[0].initials} src={upcoming[0].avatar} bg="#f5f6f9" size={40} className="rounded-full" />
            <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
              {callState === 'live' ? (
                <p className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-[#d94848]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.4px] text-[#be2828]">Live now</span>
                </p>
              ) : (
                <p className="text-[11px] font-semibold uppercase tracking-[0.4px] text-[#5f5f69]">Starts in 10 min</p>
              )}
              <p className="text-[15px] font-semibold leading-[19px] text-ink">
                {callState === 'live' ? 'Kabir is waiting — your call has started' : 'Your call with Kabir is coming up'}
              </p>
              <p className="text-xs leading-4 text-[#5f5f69]">Kabir Singh · Video · 30 min</p>
            </div>
            <button onClick={close} className="text-[13px] font-medium text-[#8a8a96]">✕</button>
          </div>
          <div className="flex items-center gap-2">
            {callState === 'live' ? (
              <>
                <button onClick={close} className="flex h-[35px] flex-1 items-center justify-center rounded-[10px] border border-line bg-white text-[13px] font-semibold text-ink">
                  Dismiss
                </button>
                <button onClick={advance} className="flex h-[33px] flex-1 items-center justify-center gap-2 rounded-[10px] bg-[#d94848] text-[13px] font-semibold text-white">
                  <Video className="size-3.5" /> Join now
                </button>
              </>
            ) : (
              <>
                <button className="flex h-[35px] flex-1 items-center justify-center rounded-[10px] border border-line bg-white text-[13px] font-semibold text-ink">
                  Remind me in 5 min
                </button>
                <button onClick={advance} className="flex h-[33px] flex-1 items-center justify-center gap-2 rounded-[10px] bg-ink text-[13px] font-semibold text-white">
                  <Video className="size-3.5" /> Open lobby
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
