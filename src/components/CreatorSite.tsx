import type { ReactNode } from 'react'
import { Lock, Play, Send } from 'lucide-react'
import { useApp } from '@/store/app'
import heroImg from '@/assets/figma/hero.jpg'
import grid1 from '@/assets/figma/grid-1.jpg'
import grid2 from '@/assets/figma/grid-2.jpg'

const ACCENT = '#592eff'

function Chip({ children, tone = 'muted' }: { children: ReactNode; tone?: 'muted' | 'new' | 'ppv' | 'members' }) {
  const styles = {
    muted: 'bg-[#f5f6f9] text-[#5f5f69]',
    new: 'bg-[#e6ecff] text-[#3753ca]',
    ppv: 'bg-[#fce9e9] text-[#9c2227]',
    members: 'bg-[#fcf2e0] text-[#8a5b0a]',
  } as const
  return <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${styles[tone]}`}>{children}</span>
}

export function CreatorSite({ accent = ACCENT, font = 'font-geist' }: { accent?: string; font?: string }) {
  const firstName = useApp((s) => s.firstName)
  const username = useApp((s) => s.username)
  const avatar = useApp((s) => s.avatar)
  const letter = ((firstName.trim()[0] || username.trim()[0] || 'A').toUpperCase())
  return (
    <div className={`flex h-full w-full flex-col bg-white ${font}`}>
      {/* Sticky header */}
      <div className="flex h-10 items-center justify-between border-b border-line px-6">
        <div className="flex items-center gap-5">
          <span className="text-[12px] font-semibold" style={{ color: accent === ACCENT ? '#353241' : accent }}>
            Home
            <span className="mt-0.5 block h-px w-full" style={{ background: accent === ACCENT ? '#353241' : accent }} />
          </span>
          <span className="text-[12px] font-semibold text-[#5f5f69]">Exclusive</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex size-7 items-center justify-center rounded-lg bg-[#fafaf8]">
            <Send className="size-3.5 text-[#353241]" />
          </button>
          <button className="rounded px-3.5 py-1.5 text-[11px] font-semibold text-white" style={{ background: accent }}>
            Join
          </button>
          <span className="text-[11px] font-semibold text-[#353241]">Log In</span>
        </div>
      </div>

      <div className="flex flex-1 gap-5 p-6">
        {/* Profile column */}
        <div className="flex w-[218px] shrink-0 flex-col">
          <div className="overflow-hidden rounded-t-[13px] rounded-b-lg bg-[#f1f0ec]">
            <div className="relative h-[148px] overflow-hidden">
              <img src={heroImg} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="flex flex-col items-center gap-2 px-3 pb-4 pt-0">
              <div className="-mt-7 z-20 rounded-full border-[1.5px] p-[3px]" style={{ borderColor: accent, background: '#fff' }}>
                {avatar ? (
                  <img src={avatar} alt="" className="z-20 size-[52px] rounded-full object-cover" />
                ) : (
                  <span
                    className="flex z-10 size-[52px] items-center justify-center rounded-full font-semibold text-white"
                    style={{ background: accent }}
                  >
                    {letter}
                  </span>
                )}
              </div>
              <p className="text-[15px] font-semibold text-[#353241]">Aanya Kapoor</p>
              <p className="text-center text-[10px] leading-[14px] text-[#5f5f69]">
                Yoga teacher &amp; wellness coach · slow living advocate. Sharing what’s helping me build a life that feels good, one mindful step at a time.
              </p>
              <div className="mt-1 flex w-full gap-2">
                <button className="h-8 flex-1 rounded-lg text-[11px] font-semibold text-white" style={{ background: accent }}>
                  Send Enquiry
                </button>
                <button className="h-8 flex-1 rounded-lg border border-line bg-white text-[11px] font-semibold text-[#353241]">
                  Connect
                </button>
              </div>
              <p className="text-[10px] font-medium text-[#5f5f69]">2.4K Subscribers</p>
            </div>
          </div>
          <p className="mt-4 text-[12px] font-semibold text-[#353241]">Highlights</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips'].map((h) => (
              <span key={h} className="rounded-full bg-[#f1f0ec] px-2.5 py-1 text-[9px] font-medium text-[#5f5f69]">
                {h}
              </span>
            ))}
          </div>
        </div>

        {/* Feed column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between border-b border-[#f0eeeb] pb-2">
            <div className="flex gap-3 text-[11px] font-semibold">
              <span className="rounded px-2 py-0.5 text-white" style={{ background: accent }}>All</span>
              <span className="px-2 py-0.5 text-[#5f5f69]">Members Only</span>
              <span className="px-2 py-0.5 text-[#5f5f69]">Public</span>
            </div>
            <span className="text-[10px] font-semibold text-[#353241]">Recent</span>
          </div>

          {/* Post 1: text */}
          <div className="border-b border-[#f0eeeb] py-3">
            <p className="text-[9px] text-[#6c6c77]">1h ago</p>
            <p className="mt-1 text-[11px] font-medium leading-[15px] text-[#353241]">
              Sunday market haul + what’s in my studio bag this week
            </p>
          </div>

          {/* Post 2: multi image */}
          <div className="border-b border-[#f0eeeb] py-3">
            <p className="text-[9px] text-[#6c6c77]">2h ago</p>
            <div className="mt-1.5 grid grid-cols-[1.7fr_1fr] grid-rows-2 gap-1">
              <img src={grid1} alt="" className="row-span-2 h-full w-full rounded-lg object-cover" />
              <img src={grid2} alt="" className="h-[74px] w-full rounded-lg object-cover" />
              <div className="relative">
                <img src={heroImg} alt="" className="h-[74px] w-full rounded-lg object-cover" />
                <span className="absolute right-1 top-1 rounded bg-black/60 px-1 text-[11px] font-semibold text-white">+3</span>
              </div>
            </div>
            <p className="mt-1.5 text-[11px] font-medium text-[#353241]">Studio shoot</p>
          </div>

          {/* Post 3: reel */}
          <div className="border-b border-[#f0eeeb] py-3">
            <p className="text-[9px] text-[#6c6c77]">18h ago</p>
            <div className="relative mx-auto mt-1.5 flex h-[190px] w-[120px] items-center justify-center overflow-hidden rounded-lg bg-[#242429]">
              <img src={grid2} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex size-8 items-center justify-center rounded-full bg-white/90">
                  <Play className="ml-0.5 size-3.5 fill-[#242429] text-[#242429]" />
                </div>
              </div>
              <span className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1 py-0.5 text-[9px] font-semibold text-white">0:48</span>
            </div>
            <p className="mt-1.5 text-[11px] font-medium text-[#353241]">Quick tip: reset your breath before a hard set</p>
          </div>

          {/* Post 4: PPV */}
          <div className="border-b border-[#f0eeeb] py-3">
            <div className="flex items-center justify-between">
              <p className="text-[9px] text-[#6c6c77]">2 days ago</p>
              <Chip tone="ppv">PPV</Chip>
            </div>
            <div className="relative mt-1.5 overflow-hidden rounded-lg bg-[#242429]">
              <img src={grid1} alt="" className="h-[130px] w-full object-cover opacity-80" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
                <span className="flex items-center gap-1 rounded-md bg-white px-2 py-1 text-[10px] font-semibold text-[#353241]">
                  <Lock className="size-2.5" /> Unlock · ₹99
                </span>
                <span className="text-[9px] text-white/80">Full studio walkthrough + gear list</span>
              </div>
            </div>
            <p className="mt-1.5 text-[11px] font-medium text-[#353241]">Full studio walkthrough + gear list (members bonus cut)</p>
          </div>

          {/* Post 5: poll */}
          <div className="border-b border-[#f0eeeb] py-3">
            <div className="flex items-center justify-between">
              <p className="text-[9px] text-[#6c6c77]">3 days ago</p>
              <Chip tone="new">New Post</Chip>
            </div>
            <p className="mt-1.5 text-[11px] font-medium text-[#353241]">Which workout style should I cover next week?</p>
            <div className="mt-2 space-y-1">
              {[
                { label: 'HIIT', pct: 62 },
                { label: 'Yoga Flow', pct: 38 },
              ].map((o) => (
                <div key={o.label} className="flex h-[18px] items-center rounded-[5px] bg-[#f0eeeb]">
                  <span className="h-full rounded-[5px]" style={{ width: `${o.pct}%`, background: accent }} />
                  <span className="ml-1.5 text-[9px] font-medium text-[#353241]">{o.label}</span>
                  <span className="ml-auto mr-1.5 text-[9px] font-semibold text-[#5f5f69]">{o.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Post 6: members locked */}
          <div className="border-b border-[#f0eeeb] py-3">
            <div className="flex items-center justify-between">
              <p className="text-[9px] text-[#6c6c77]">4 days ago</p>
              <Chip tone="members">Members</Chip>
            </div>
            <div className="relative mt-1.5 grid grid-cols-[1.7fr_1fr] grid-rows-2 gap-1 overflow-hidden rounded-lg">
              <img src={grid1} alt="" className="row-span-2 h-[150px] w-full object-cover" />
              <img src={grid2} alt="" className="h-[73px] w-full object-cover" />
              <div className="relative">
                <img src={heroImg} alt="" className="h-[73px] w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Lock className="size-4 text-white" />
                </div>
              </div>
            </div>
            <p className="mt-1.5 text-[11px] font-medium text-[#353241]">Monthly members-only yoga series — week 3</p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#f0eeeb] py-3 text-center text-[10px] text-[#8a8a96]">
        Powered by <span className="font-semibold text-[#353241]">Creator-O</span>
      </div>
    </div>
  )
}
