import { useNavigate } from 'react-router-dom'

export function Landing() {
  const nav = useNavigate()
  return (
    <div className="min-h-screen bg-white font-inter">
      {/* Nav */}
      <nav className="flex h-[65px] items-center justify-between bg-[#f5f5f5] px-6">
        <div className="h-6 w-[110px] rounded-sm bg-[#bfbfbf]" />
        <div className="flex gap-8">
          {['Nav 1', 'Nav 2', 'Nav 3', 'Nav 4'].map((n) => (
            <span key={n} className="text-sm text-[#737373]">{n}</span>
          ))}
        </div>
        <div className="flex items-center gap-24">
          <button onClick={() => nav('/auth')} className="text-right text-sm text-[#000100]">
            Sign In
          </button>
          <button
            onClick={() => nav('/auth')}
            className="rounded bg-[#1e1e1e] px-4 py-2 text-sm text-white"
          >
            Join as a Creator
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex flex-col items-center gap-5 bg-[#fafafa] px-6 py-24">
        <p className="text-xs tracking-[0.1em] text-[#8c8c8c]">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="max-w-[760px] text-center text-[48px] font-bold leading-[58px] text-[#333]">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="max-w-[560px] text-center text-lg leading-[22px] text-[#737373]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.
        </p>
        <div className="flex gap-3">
          <button onClick={() => nav('/auth')} className="rounded bg-[#4d4d4d] px-6 py-3 text-sm text-white">
            Get Started
          </button>
          <button className="rounded border border-[#b3b3b3] px-6 py-3 text-sm text-[#4d4d4d]">Learn More</button>
        </div>
        <div className="mt-4 flex h-[460px] w-full max-w-[1000px] items-center justify-center rounded-sm bg-[#d9d9d9]">
          <span className="text-sm text-[#8c8c8c]">IMAGE PLACEHOLDER</span>
        </div>
      </div>
    </div>
  )
}
