import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, TriangleAlert, User } from 'lucide-react'
import { AuthBackdrop, Btn, ProfileCard } from '@/components/bits'
import { Input } from '@/components/ui/input'
import { useApp } from '@/store/app'
import avatarAanya from '@/assets/figma/avatar-aanya.png'

const TAKEN = ['aanya', 'maya', 'admin']

export function Profile() {
  const { firstName, lastName, username, avatar, uploadError, set } = useApp()
  const [fn, setFn] = useState(firstName)
  const [ln, setLn] = useState(lastName)
  const [un, setUn] = useState(username)
  const [userErr, setUserErr] = useState(false)
  const [avatarErr, setAvatarErr] = useState(false)
  const [error, setError] = useState<string | null>(uploadError)
  const [cropOpen, setCropOpen] = useState<'idle' | 'crop' | 'failed'>('idle')
  const [pendingImg, setPendingImg] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const nav = useNavigate()

  const onFile = (f: File | undefined) => {
    if (!f) return
    const ok = /image\/(png|jpe?g)/.test(f.type) && f.size < 5 * 1024 * 1024
    if (!ok) {
      setAvatarErr(true)
      setError('This file is too large. Please use a PNG or JPG under 5MB.')
      set({ uploadError: 'invalid' })
      return
    }
    setAvatarErr(false)
    setError(null)
    const reader = new FileReader()
    reader.onload = () => {
      setPendingImg(reader.result as string)
      setCropOpen('crop')
    }
    reader.readAsDataURL(f)
  }

  const savePhoto = () => {
    set({ avatar: pendingImg })
    setCropOpen('idle')
    setError(null)
  }

  const suggestions = useMemo(() => {
    const f = fn.trim().toLowerCase() || 'creator'
    const l = ln.trim().toLowerCase()
    const cands = [l ? `${f}.${l}` : f, `${f}_${l ? l[0] : 'k'}`, `its${f}`]
    return [...new Set(cands)].filter((c) => c && !TAKEN.includes(c)).slice(0, 3)
  }, [fn, ln])

  const continueClick = () => {
    const clean = un.trim().toLowerCase()
    if (!clean || TAKEN.includes(clean)) {
      setUserErr(true)
      set({ usernameError: true })
      return
    }
    set({ firstName: fn, lastName: ln, username: clean, stage: 'website', usernameError: false })
    nav('/website')
  }

  const complete = !!(fn.trim() && ln.trim() && un.trim())
  const avatarSrc = avatar && !avatar.startsWith('blob:') ? avatar : null

  return (
    <div className="relative flex min-h-screen items-center justify-center py-10">
      <AuthBackdrop />
      <ProfileCard>
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-1 text-center">
            <h1 className="font-inter text-[28px] font-bold leading-[34px] text-[#353241]">Complete your profile</h1>
            <p className="font-inter text-sm leading-[17px] text-[#5f5f69]">This is how fans will see you.</p>
          </div>

          {/* Avatar upload */}
          <div className="relative">
            <button
              onClick={() => fileRef.current?.click()}
              className={`flex size-[90px] items-center justify-center overflow-hidden rounded-full ${
                avatarErr ? 'border-2 border-[#e5484d]' : ''
              }`}
              style={{ background: '#d9d9d9' }}
            >
              {avatarSrc ? (
                <img src={avatarSrc} alt="" className="h-full w-full object-cover" />
              ) : (
                <User className="size-12 text-[#353241]" strokeWidth={3} />
              )}
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute bottom-0 right-0 flex size-[22px] items-center justify-center rounded-full bg-[#353241]"
            >
              <Plus className="size-3 text-white" strokeWidth={3} />
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg"
            className="hidden"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          {error && avatarErr && (
            <span className="flex items-center justify-center gap-1.5">
              <TriangleAlert className="size-4 text-[#e5484d]" strokeWidth={2} />
              <span className="font-inter text-xs leading-[14.5px] text-[#9c2226]">{error}</span>
            </span>
          )}

          {/* Name row */}
          <div className="flex w-full gap-3">
            <label className="flex flex-1 flex-col gap-1.5">
              <span className="font-inter text-[13px] font-medium leading-4 text-[#5f5f69]">First Name</span>
              
              <Input
                value={fn}
                onChange={(e) => setFn(e.target.value)}
                placeholder="First name"
                className="h-14 w-full rounded-lg border-line bg-white px-4 font-inter text-base leading-6 text-[#353241] placeholder:text-[#6c6c77]"
              />
            </label>
            <label className="flex flex-1 flex-col gap-1.5">
              <span className="font-inter text-[13px] font-medium leading-4 text-[#5f5f69]">Last Name</span>
              <Input
                value={ln}
                onChange={(e) => setLn(e.target.value)}
                placeholder="Last name"
                className="h-14 w-full rounded-lg border-line bg-white px-4 font-inter text-base leading-6 text-[#353241] placeholder:text-[#6c6c77]"
              />
            </label>
          </div>

          {/* Username */}
          <label className="flex w-full flex-col gap-1.5">
            <span className="font-inter text-[13px] font-medium leading-4 text-[#5f5f69]">Username</span>
            <Input
              value={un}
              onChange={(e) => {
                setUn(e.target.value)
                setUserErr(false)
                set({ usernameError: false })
              }}
              placeholder="Choose a username"
              className={`h-14 w-full rounded-lg border bg-white px-4 font-inter text-base leading-6 text-[#353241] outline-none placeholder:text-[#6c6c77] ${
                userErr ? 'border-[1.5px] border-[#db332e]' : 'border-line'
              }`}
            />
            {userErr && (
              <>
                <span className="flex items-center gap-1.5">
                  <TriangleAlert className="size-3.5 text-[#db332e]" strokeWidth={2} />
                  <span className="font-inter text-xs leading-[14.5px] text-[#db332e]">This username is already taken.</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="font-inter text-xs text-[#73737a]">Try:</span>
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => { setUn(s); setUserErr(false); set({ usernameError: false }) }}
                      className="rounded-full bg-[#f2f2f5] px-2.5 py-1 font-inter text-xs text-[#17171c]"
                    >
                      {s}
                    </button>
                  ))}
                </span>
              </>
            )}
          </label>
          <p className="-mt-2 w-full text-center font-inter text-xs leading-[14.5px] text-[#6c6c77]">
            creators.app/{un.trim() || 'username'}
          </p>

          <Btn variant={complete ? 'purple' : 'disabled'} onClick={continueClick} disabled={!complete} className="h-12 rounded-lg font-medium">
            Continue
          </Btn>
        </div>
      </ProfileCard>

      {/* Crop / upload-failed modal */}
      {cropOpen !== 'idle' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18171d]/50 p-6">
          <div className="flex w-[440px] max-w-full flex-col items-center gap-5 rounded-[20px] bg-white p-8 shadow-[0_12px_40px_rgba(0,0,0,0.25)]">
            <h2 className="font-inter text-[22px] font-bold leading-[27px] text-[#353241]">
              {cropOpen === 'failed' ? 'Upload failed' : 'Crop your photo'}
            </h2>
            <p className="text-center font-inter text-[13px] leading-4 text-[#5f5f69]">
              {cropOpen === 'failed'
                ? 'Check your connection and try again.'
                : 'For best results, use a PNG or JPG image at least 300 × 300px.'}
            </p>
            <div className="relative flex size-[376px] max-w-full items-center justify-center overflow-hidden rounded-xl bg-[#f1f0ec]">
              {cropOpen === 'failed' ? (
                <div className="flex flex-col items-center gap-3">
                  <span className="flex size-14 items-center justify-center rounded-full bg-white">
                    <TriangleAlert className="size-7 text-[#353241]" strokeWidth={1.8} />
                  </span>
                  <span className="font-inter text-sm font-medium text-[#353241]">Upload failed</span>
                </div>
              ) : pendingImg ? (
                <>
                  <img src={pendingImg} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="absolute size-[280px] rounded-full border-2 border-white shadow-[0_0_0_2000px_rgba(0,0,0,0.4)]" />
                </>
              ) : (
                <img src={avatarAanya} alt="" className="absolute inset-0 h-full w-full object-cover" />
              )}
            </div>
            {/* Zoom slider */}
            <div className="flex w-full items-center gap-3">
              <span className="text-[#353241]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="2" width="14" height="12" rx="1" stroke="#353241"/><circle cx="5" cy="6" r="1.5" fill="#353241"/><path d="M1 11l4-4 3 3 3-3 4 4" stroke="#353241"/></svg>
              </span>
              <div className="relative h-1 flex-1 rounded-full bg-[#e2e0e6]">
                <div className="absolute size-[18px] -translate-x-1/2 -translate-y-[7px] rounded-full border-[1.5px] border-[#17171c] bg-white shadow" style={{ left: '45%' }} />
              </div>
              <span className="text-[#353241]">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="3" width="16" height="14" rx="1" stroke="#353241"/><circle cx="6" cy="8" r="1.8" fill="#353241"/><path d="M2 13l4-4 4 4 3-3 5 5" stroke="#353241"/></svg>
              </span>
            </div>
            <div className="flex w-full gap-3">
              <button
                onClick={() => {
                  setCropOpen('idle')
                  setError(null)
                  set({ uploadError: null })
                }}
                className="flex h-12 flex-1 items-center justify-center font-inter text-sm font-medium text-[#5f5f69]"
              >
                Cancel
              </button>
              {cropOpen === 'crop' ? (
                <button
                  onClick={savePhoto}
                  className="flex h-12 flex-[1.4] items-center justify-center rounded-lg bg-ink font-inter text-base font-medium text-white"
                >
                  Save Photo
                </button>
              ) : (
                <button
                  onClick={() => fileRef.current?.click()}
                  className="flex h-12 flex-[1.4] items-center justify-center rounded-lg bg-ink font-inter text-base font-medium text-white"
                >
                  Try Again
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
