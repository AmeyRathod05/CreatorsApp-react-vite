import { useNavigate } from 'react-router-dom'
import { CreditCard, Images, Link2 } from 'lucide-react'
import { CreatorSite } from '@/components/CreatorSite'
import { useApp } from '@/store/app'

const COLORS = [
  { key: 'purple', label: 'Purple', value: '#592eff' },
  { key: 'charcoal', label: 'Charcoal', value: '#000100' },
  { key: 'orange', label: 'Orange', value: '#ff4d00' },
  { key: 'red', label: 'Red', value: '#e9281f' },
]

const FONTS = [
  { key: 'Geist', css: 'font-geist' },
  { key: 'Figtree', css: 'font-figtree' },
  { key: 'DM Sans', css: 'font-dmsans' },
  { key: 'Urbanist', css: 'font-urbanist' },
]

export function Website() {
  const { color, font, set } = useApp()
  const nav = useNavigate()
  const accent = COLORS.find((c) => c.key === color)?.value ?? '#592eff'
  const fontCss = FONTS.find((f) => f.key === font)?.css ?? 'font-geist'

  return (
    <div className="min-h-screen bg-white px-12 pb-16 pt-10">
      <h1 className="text-center font-inter text-[30px] font-bold leading-9 text-[#353241]">Here's your website</h1>
      <p className="mt-1 text-center font-inter text-[15px] leading-[18px] text-[#5f5f69]">
        Preview and customize the look — you can always change this later.
      </p>

      <div className="mx-auto mt-10 flex max-w-[1400px] items-start gap-6">
        {/* Left: browser preview + actions */}
        <div className="flex w-[800px] shrink-0 flex-col gap-10">
          <div className="overflow-hidden rounded-2xl border border-line shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
            {/* Chrome bar */}
            <div className="flex h-11 items-center gap-2 bg-[#f1f0ec] pl-4">
              <span className="size-2 rounded-full bg-[#d1d1d1]" />
              <span className="size-2 rounded-full bg-[#d1d1d1]" />
              <span className="size-2 rounded-full bg-[#d1d1d1]" />
              <div className="ml-2 flex h-[25px] items-center rounded-full bg-white px-3">
                <span className="font-inter text-xs text-[#6c6c77]">creators.app/aanya</span>
              </div>
            </div>
            {/* Site */}
            <div className="site-scroll h-[700px] overflow-y-auto">
              <CreatorSite accent={accent} font={fontCss} />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex w-[512px] max-w-full gap-[17px]">
            <button
              onClick={() => nav('/dashboard')}
              className="h-16 flex-[1.3] rounded-lg bg-primary font-inter text-base font-medium text-white"
            >
              Complete Building the Website
            </button>
            <button
              onClick={() => nav('/dashboard')}
              className="h-16 flex-1 rounded-lg border border-line bg-[#fafaf8] font-inter text-base text-[#353241]"
            >
              Skip to Dashboard
            </button>
          </div>
        </div>

        {/* Right: customize panel + perks */}
        <div className="flex w-[512px] shrink-0 flex-col gap-3">
          <div className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-7 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
            <div>
              <h2 className="font-inter text-xl font-bold text-[#353241]">Make it yours</h2>
              <p className="mt-1 font-inter text-[13px] leading-4 text-[#5f5f69]">
                Pick a look for your site. You can change this anytime.
              </p>
            </div>

            <div>
              <p className="font-inter text-[13px] font-medium text-[#5f5f69]">Color</p>
              <div className="mt-2.5 flex gap-4">
                {COLORS.map((c) => (
                  <button key={c.key} onClick={() => set({ color: c.key })} className="flex flex-col items-center gap-1.5">
                    <span
                      className={`flex size-12 items-center justify-center rounded-full ${color === c.key ? 'border-2 border-[#17171c]' : ''}`}
                    >
                      <span className="size-9 rounded-full" style={{ background: c.value }} />
                    </span>
                    <span className="font-inter text-[11px] text-[#6c6c77]">{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-inter text-[13px] font-medium text-[#5f5f69]">Font</p>
              <div className="mt-2.5 flex flex-col gap-2.5">
                {FONTS.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => set({ font: f.key })}
                    className={`flex items-center gap-3 rounded-[10px] border bg-[#f1f0ec] px-3.5 py-2.5 ${
                      font === f.key ? 'border-[1.5px] border-[#17171c]' : 'border-line'
                    }`}
                  >
                    <span className={`text-lg text-[#353241] ${f.css}`}>Aa</span>
                    <span className="font-inter text-[13px] text-[#353241]">{f.key}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-7 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
            {[
              { icon: Images, text: 'Post exclusive content for your subscribers' },
              { icon: CreditCard, text: 'Sell memberships & one-off unlocks' },
              { icon: Link2, text: 'Replace every other bio link with this one' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <Icon className="size-5 text-[#353241]" strokeWidth={1.5} />
                <span className="font-inter text-base leading-[19px] text-[#5f5f69]">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
