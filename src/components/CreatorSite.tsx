import { Image as ImageIcon, Pin, Send, Sparkle } from 'lucide-react'
import { useApp } from '@/store/app'
import heroImg from '@/assets/figma/hero.jpg'
import grid1 from '@/assets/figma/grid-1.jpg'

const ACCENT = '#592eff'

export function CreatorSite({ accent = ACCENT, font = 'font-geist' }: { accent?: string; font?: string }) {
  const firstName = useApp((s) => s.firstName)
  const username = useApp((s) => s.username)
  const rawAvatar = useApp((s) => s.avatar)
  const avatar = rawAvatar && !rawAvatar.startsWith('blob:') ? rawAvatar : null
  const letter = ((firstName.trim()[0] || username.trim()[0] || 'A').toUpperCase())
  return (
    <div className={`flex min-h-full w-full flex-col bg-white ${font}`}>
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
          <button className="flex size-5 items-center justify-center rounded-lg bg-[#fafaf8]">
            <Send className="size-2.5 text-[#353241]" />
          </button>
          <button className="rounded px-3.5 py-1.5 text-[11px] font-semibold text-white" style={{ background: accent }}>
            Join
          </button>
          <span className="text-[11px] font-semibold text-[#353241]">Log In</span>
        </div>
      </div>

      <div className="flex flex-1 gap-5 p-6">
        {/* Column 1: Profile + Highlights */}
        <div className="flex w-[218px] shrink-0 flex-col gap-4">
          <div className="overflow-hidden rounded-t-[13px] rounded-b-lg bg-[#f1f0ec]">
            <div className="relative h-[220px] overflow-hidden rounded-t-[13px]">
              <img src={heroImg} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col  items-center z-20 gap-2 px-3 pb-4 pt-2">
              <div className="-mt-7 flex z-20 items-center gap-1.5">
                <div className="rounded-full border-[1.5px] p-[3px]" style={{ borderColor: accent, background: '#fff' }}>
                  {avatar ? (
                    <img src={avatar} alt="" className="size-[52px] rounded-full object-cover" />
                  ) : (
                    <span
                      className="flex size-[52px] items-center justify-center rounded-full font-semibold text-white"
                      style={{ background: accent }}
                    >
                      {letter}
                    </span>
                  )}
                </div>
                <Sparkle className="size-2.5 text-[#353241]" />
              </div>
              <p className="text-[15px] font-semibold text-[#353241]">Maya Chen</p>
              <p className="text-[10px] leading-[14px] text-[#5f5f69]">
                Yoga teacher &amp; wellness coach · slow living advocate. Sharing what's helping me build a life that feels good, one mindful step at a time.
              </p>
              <div className="flex gap-2 w-full">
                <button className="h-8 flex-1 rounded-lg text-[11px] font-semibold text-white" style={{ background: accent }}>
                  Send Enquiry
                </button>
                <button className="h-8 flex-1 rounded-lg border border-line bg-white text-[11px] font-semibold text-[#353241]">
                  Connect
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-lg bg-[#f1f0ec] p-2.5">
            <p className="text-[12px] font-semibold text-[#353241]">Highlights</p>
            <div className="flex gap-2">
              {['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel'].map((h) => (
                <div key={h} className="flex w-[33px] shrink-0 flex-col items-center gap-1">
                  <span className="size-[33px] rounded-full border-2 p-[2px]" style={{ borderColor: accent }}>
                    <img src={grid1} alt="" className="h-full w-full rounded-full object-cover" />
                  </span>
                  <span className="text-[9px] font-medium text-[#5f5f69]">{h}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2: Content feed with filter + multi-image grid */}
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex gap-3">
            <button className="rounded px-2 py-1 text-[10px] font-semibold text-white" style={{ background: accent }}>All</button>
            <button className="rounded border border-line bg-white px-2 py-1 text-[10px] font-semibold text-[#5f5f69]">Members Only</button>
            <button className="rounded border border-line bg-white px-2 py-1 text-[10px] font-semibold text-[#5f5f69]">Public</button>
          </div>
          <p className="text-[12px] font-semibold text-[#353241]">Recent</p>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1 text-[10px] text-[#6c6c77]">
                <Pin className="size-3 rotate-45" />
                <div className="flex flex-row gap-3">
                  <span className="font-semibold">Pinned</span>
                  <span>1h ago</span>
                </div>
            </div>

            <div className="grid grid-cols-[175px_62px_62px] grid-rows-[93px_93px] gap-0 rounded-lg bg-white p-0">
              <div className="relative border col-span-1 row-span-2 h-[187px] bg-[#d0cecb]">
                <ImageIcon className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-8 text-[#353241]" />
              </div>
              <div className="relative h-[93px]  border bg-[#d0cecb]">
                <ImageIcon className="absolute  border left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-3 text-[#353241]" />
              </div>
              <div className="relative h-[93px] border bg-[#d0cecb]">
                <ImageIcon className="absolute  border left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-3 text-[#353241]" />
              </div>
              <div className="relative h-[93px] border bg-[#d0cecb]">
                <ImageIcon className="absolute  border left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-3 text-[#353241]" />
              </div>
              <div className="relative h-[93px] border bg-black">
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[15px] font-semibold text-white">+3</span>
              </div>
            </div>

            <div className="grid grid-cols-[175px_62px_62px] grid-rows-[93px_93px] gap-0 rounded-lg bg-white p-0">
              <div className="relative border col-span-1 row-span-2 h-[187px] bg-[#d0cecb]">
                <ImageIcon className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-8 text-[#353241]" />
              </div>
              <div className="relative h-[93px]  border bg-[#d0cecb]">
                <ImageIcon className="absolute  border left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-3 text-[#353241]" />
              </div>
              <div className="relative h-[93px] border bg-[#d0cecb]">
                <ImageIcon className="absolute  border left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-3 text-[#353241]" />
              </div>
              <div className="relative h-[93px] border bg-[#d0cecb]">
                <ImageIcon className="absolute  border left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-3 text-[#353241]" />
              </div>
              <div className="relative h-[93px] border bg-black">
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[15px] font-semibold text-white">+3</span>
              </div>
            </div>

            <p className="text-[11px] font-medium text-[#353241]">
              Sunday market haul + what's in my studio bag this week
            </p>
          </div>
        </div>
        

        {/* Column 3: Announcement carousel + Subscriptions */}
        <div className="flex w-[165px] shrink-0 flex-col gap-4">
          <div className="relative h-[154px] overflow-hidden rounded-[13px]" style={{ background: accent }}>
            <div className="absolute right-0 top-0 size-[121px] rounded-full bg-white/10" />
            <div className="absolute left-4 top-3 flex items-center gap-1 rounded-full bg-white px-2 py-1">
              <span className="size-1.5 rounded-full bg-[#ff6666]" />
              <span className="text-[10px] font-semibold text-black">UPCOMING EVENT</span>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-[12px] font-semibold text-white">Live Q&A: Building a Slow Morning Routine</p>
              <p className="mt-1 text-[11px] text-white/80">Sun, Aug 24 · 7:00 PM</p>
              <button className="mt-2 w-full rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[#353241]">
                Set Reminder
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-[12px] font-semibold text-[#353241]">Subscriptions</p>
            <span className="text-[10px] font-semibold text-[#18171d]">View all</span>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-2 rounded-lg border border-line bg-[#f1f0ec] p-3">
              <div className="flex items-baseline gap-1">
                <span className="text-[15px] font-semibold text-[#353241]">₹199</span>
                <span className="text-[10px] text-[#6c6c77]">/mo</span>
              </div>
              <p className="text-[10px] text-[#5f5f69]">Community posts & Lives</p>
              <button className="rounded-lg  py-1 text-[11px] font-semibold text-white" style={{ background: accent }}>
                Subscribe
              </button>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-line bg-[#f1f0ec] p-3">
              <div className="flex items-baseline gap-1">
                <span className="text-[15px] font-semibold text-[#353241]">₹599</span>
                <span className="text-[10px] text-[#6c6c77]">/mo</span>
              </div>
              <p className="text-[10px] text-[#5f5f69]">Everything + 1:1 access</p>
              <button className="rounded-lg text-[11px] py-1 font-semibold text-white" style={{ background: accent }}>
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

    
    </div>
  )
}
