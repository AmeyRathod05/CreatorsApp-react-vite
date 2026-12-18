import { Play, Send } from 'lucide-react'
import { useApp } from '@/store/app'
import heroImg from '@/assets/figma/hero.jpg'
import grid1 from '@/assets/figma/grid-1.jpg'
import grid2 from '@/assets/figma/grid-2.jpg'

const ACCENT = '#592eff'

export function CreatorSite({ accent = ACCENT, font = 'font-geist' }: { accent?: string; font?: string }) {
  const firstName = useApp((s) => s.firstName)
  const username = useApp((s) => s.username)
  const rawAvatar = useApp((s) => s.avatar)
  const avatar = rawAvatar && !rawAvatar.startsWith('blob:') ? rawAvatar : null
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

        {/* Content column: highlights, subscriptions, live Q&A */}
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          {/* Highlights */}
          <section className="flex flex-col gap-2">
            <p className="text-[12px] font-semibold text-[#353241]">Highlights</p>
            <div className="flex gap-3 overflow-hidden">
              {[
                { label: 'Yoga', img: grid1 },
                { label: 'Recipes', img: grid2 },
                { label: 'Studio', img: heroImg },
                { label: 'Q&A', img: grid1 },
                { label: 'Travel', img: grid2 },
                { label: 'Tips', img: heroImg },
              ].map((h) => (
                <div key={h.label} className="flex w-[64px] shrink-0 flex-col items-center gap-1">
                  <span
                    className="size-[52px] rounded-full border-2 p-[2px]"
                    style={{ borderColor: accent }}
                  >
                    <img src={h.img} alt="" className="h-full w-full rounded-full object-cover" />
                  </span>
                  <span className="text-[9px] font-medium text-[#5f5f69]">{h.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Subscriptions */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-semibold text-[#353241]">Subscriptions</p>
              <span className="text-[10px] font-semibold" style={{ color: accent }}>See all</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <img src={grid1} alt="" className="h-[110px] w-full rounded-lg object-cover" />
              <img src={grid2} alt="" className="h-[110px] w-full rounded-lg object-cover" />
              <div className="relative">
                <img src={heroImg} alt="" className="h-[110px] w-full rounded-lg object-cover" />
                <span className="absolute bottom-1.5 right-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                  +12
                </span>
              </div>
            </div>
            <div className="mt-1 flex flex-col gap-1.5">
              {[
                { name: 'Monthly', price: '₹499/mo', tag: 'Most popular' },
                { name: 'Quarterly', price: '₹1,299', tag: null },
                { name: 'Yearly', price: '₹4,999', tag: null },
              ].map((p) => (
                <div
                  key={p.name}
                  className="flex items-center gap-2 rounded-lg border border-line bg-white px-2.5 py-2"
                >
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="text-[11px] font-semibold text-[#353241]">{p.name}</span>
                    <span className="text-[9px] text-[#6c6c77]">{p.price}</span>
                  </div>
                  {p.tag && (
                    <span className="rounded-full px-1.5 py-0.5 text-[8px] font-semibold text-white" style={{ background: accent }}>
                      {p.tag}
                    </span>
                  )}
                  <button
                    className="rounded-md px-2.5 py-1 text-[10px] font-semibold text-white"
                    style={{ background: accent }}
                  >
                    Join
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Live Q&A */}
          <section className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <p className="text-[12px] font-semibold text-[#353241]">Live Q&A</p>
              <span className="flex items-center gap-1 text-[10px] font-semibold text-[#d94848]">
                <span className="size-1.5 rounded-full bg-[#d94848]" /> Live
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-line bg-white p-2.5">
              <div className="relative size-[44px] shrink-0 overflow-hidden rounded-lg">
                <img src={heroImg} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Play className="ml-0.5 size-3 fill-white text-white" />
                </div>
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-[11px] font-semibold text-[#353241]">Sunday Reset Q&A</span>
                <span className="text-[9px] text-[#6c6c77]">Sun, 6:00 PM · 24 going</span>
              </div>
              <button
                className="rounded-md px-2.5 py-1 text-[10px] font-semibold text-white"
                style={{ background: accent }}
              >
                RSVP
              </button>
            </div>
          </section>
        </div>
      </div>

      <div className="border-t border-[#f0eeeb] py-3 text-center text-[10px] text-[#8a8a96]">
        Powered by <span className="font-semibold text-[#353241]">Creator-O</span>
      </div>
    </div>
  )
}
