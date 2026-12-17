import { AppShell } from '@/components/AppShell'
import { CallNotification } from '@/components/CallNotification'

function Ph({ className = '', tone = 'line' }: { className?: string; tone?: 'dark' | 'line' }) {
  return <div className={`rounded-[5px] ${tone === 'dark' ? 'bg-[#d8d5cf]' : 'bg-[#e2e0e6]'} ${className}`} />
}

export function Home() {
  const name = 'Aanya'
  return (
    <AppShell active="Home">
      <div className="flex min-h-screen flex-col gap-6 px-10 pb-8 pt-8">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Good afternoon, {name}</h1>
          <p className="mt-1 text-sm text-[#5f5f69]">Here's what's happening with your page today.</p>
        </div>

        {/* Stats placeholders */}
        <div className="grid grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-2.5 rounded-[14px] border border-line p-5">
              <Ph tone="dark" className="h-2.5 w-[90px]" />
              <Ph className="h-[22px] w-[60px] rounded-md" />
            </div>
          ))}
        </div>

        {/* Panel placeholders */}
        <div className="grid flex-1 grid-cols-2 gap-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-3 rounded-[14px] border border-line p-5">
              <Ph tone="dark" className="h-2.5 w-[320px] max-w-full" />
              {Array.from({ length: 5 }).map((_, j) => (
                <Ph key={j} className="h-2.5 w-[220px] max-w-full" />
              ))}
            </div>
          ))}
        </div>
      </div>
      <CallNotification />
    </AppShell>
  )
}
