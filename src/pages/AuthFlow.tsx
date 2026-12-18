import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Mail, Smartphone } from 'lucide-react'
import {
  AuthBackdrop,
  AuthCard,
  BackRow,
  Btn,
  EmailChip,
  ErrorNote,
  Field,
} from '@/components/bits'
import { useApp, type AuthStage } from '@/store/app'
import brandMark from '@/assets/figma/brand-mark.png'

const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)
const passwordOk = (p: string) => p.length >= 8 && /[a-zA-Z]/.test(p) && /\d/.test(p) && /[^a-zA-Z0-9]/.test(p)

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M19.6 10.23c0-.68-.06-1.34-.18-1.98H10v3.76h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.75 2.98-4.33 2.98-7.3Z" fill="#4285F4" />
      <path d="M10 20c2.7 0 4.97-.9 6.62-2.42l-3.24-2.5c-.9.6-2.05.95-3.38.95-2.6 0-4.8-1.76-5.59-4.12H1.07v2.6A10 10 0 0 0 10 20Z" fill="#34A853" />
      <path d="M4.41 11.91A6 6 0 0 1 4.09 10c0-.66.11-1.31.32-1.91V5.5H1.07A10 10 0 0 0 0 10c0 1.61.39 3.14 1.07 4.5l3.34-2.59Z" fill="#FBBC05" />
      <path d="M10 3.98c1.47 0 2.79.5 3.82 1.5l2.87-2.87A9.6 9.6 0 0 0 10 0 10 10 0 0 0 1.07 5.5l3.34 2.59C5.2 5.74 7.4 3.98 10 3.98Z" fill="#EA4335" />
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg width="17" height="20" viewBox="0 0 17 20" fill="none">
      <path d="M13.05 10.23c-.03-2.35 1.92-3.48 2.01-3.53-1.1-1.6-2.8-1.82-3.4-1.85-1.44-.15-2.82.85-3.55.85-.74 0-1.87-.83-3.08-.81-1.58.02-3.05.92-3.87 2.33-1.65 2.86-.42 7.1 1.19 9.42.78 1.14 1.72 2.4 2.94 2.36 1.18-.05 1.63-.77 3.05-.77 1.43 0 1.83.77 3.08.74 1.27-.02 2.07-1.16 2.84-2.3.9-1.31 1.27-2.58 1.29-2.65-.03-.01-2.48-.95-2.5-3.79ZM10.9 3.4c.66-.8 1.1-1.92.98-3.03-.95.04-2.1.63-2.78 1.43-.61.71-1.14 1.84-.99 2.93 1.05.08 2.12-.53 2.79-1.33Z" fill="#000" />
    </svg>
  )
}

/* ---------- 3a: choice ---------- */
function Choice() {
  const { method, set } = useApp()
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const nav = useNavigate()

  const submit = () => {
    if (method === 'email') {
      if (!emailOk(value)) {
        setError('Please enter a valid email address.')
        return
      }
      set({ email: value, stage: 'password', accountExists: value === 'aanya@example.com' })
      nav('/auth/password')
    } else {
      if (value.replace(/\D/g, '').length < 10) {
        setError('Please enter a valid mobile number.')
        return
      }
      set({ phone: value, stage: 'otp', otpError: false })
      nav('/auth/otp')
    }
  }

  const isEmail = method === 'email'
  return (
    <AuthCard>
      <div className="flex flex-col items-center gap-6 px-12 pb-8 pt-12">
        <img src={brandMark} alt="Creators.app" className="size-[72px] rounded-[36px] object-cover" />
        <div className="flex text-center w-full flex-col gap-1">
          <h1 className="text-xl font-semibold leading-7 text-ink-2">Welcome to Creators.app</h1>
          <p className="text-base leading-6 text-ink-3">Please sign in or sign up below.</p>
        </div>
        <div className="flex w-full items-center justify-between">
          <span className="text-base font-semibold leading-6 text-ink-2">{isEmail ? 'Email' : 'Mobile number'}</span>
          <button
            onClick={() => {
              set({ method: isEmail ? 'phone' : 'email' })
              setValue('')
              setError(null)
            }}
            className="flex items-center gap-1.5"
          >
            {isEmail ? <Smartphone className="size-4 text-ink-2" /> : <Mail className="size-4 text-ink-2" />}
            <span className="text-base font-semibold leading-6 text-ink-3">{isEmail ? 'Use Mobile Number' : 'Use Email'}</span>
          </button>
        </div>
        <Field
          value={value}
          onChange={(v) => {
            setValue(v)
            setError(null)
          }}
          placeholder={isEmail ? 'you@email.com' : '+91 00000 00000'}
          error={!!error}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
        />
        {error && <ErrorNote>{error}</ErrorNote>}
        <Btn variant={value ? 'primary' : 'disabled'} onClick={submit} disabled={!value}>
          {isEmail ? 'Continue with Email' : 'Send Code'}
        </Btn>
        <div className="flex w-full justify-end">
  <button
    onClick={() => {
      set({ email: isEmail ? value : '', stage: 'reset-request' })
      nav('/auth/reset')
    }}
    className="text-base font-semibold leading-6 text-ink-3"
  >
    Forgot password?
  </button>
</div>
      </div>
      {isEmail && (
        <>
          <div className="h-px w-full bg-line-3" />
          <div className="flex flex-col gap-3 px-12 pb-12 pt-8">
            <button onClick={() => nav('/dashboard')} className="flex h-[42px] w-full items-center justify-center gap-2.5 rounded-xl border border-line bg-surface-3">
              <GoogleIcon />
              <span className="text-base font-semibold leading-6 text-ink-2">Sign in with Google</span>
            </button>
            <button onClick={() => nav('/dashboard')} className="flex h-[42px] w-full items-center justify-center gap-2.5 rounded-xl border border-line bg-surface-3">
              <AppleIcon />
              <span className="text-base font-semibold leading-6 text-ink-2">Sign in with Apple</span>
            </button>
          </div>
        </>
      )}
    </AuthCard>
  )
}

/* ---------- 3b / 3c: password ---------- */
function Password() {
  const { email, accountExists, set } = useApp()
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const nav = useNavigate()
  const existing = accountExists !== false

  const submit = () => {
    if (existing) {
      if (pw.length < 6) {
        setError('Incorrect password. Try again or reset it.')
        return
      }
      set({ stage: 'website' })
      nav('/dashboard')
    } else {
      if (!passwordOk(pw)) {
        setError('Password must be 8+ characters and include a letter, a number, and a symbol.')
        return
      }
      set({ stage: 'profile' })
      nav('/profile')
    }
  }

  return (
    <AuthCard>
      <div className="flex flex-col gap-6 p-12">
        <BackRow onClick={() => { set({ stage: 'choice' }); nav('/auth') }} />
        <EmailChip email={email || 'you@email.com'} onEdit={() => { set({ stage: 'choice' }); nav('/auth') }} />
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-medium leading-7 text-ink-2">
            {existing ? 'Enter your password' : 'Create a password'}
          </h2>
          <p className="text-base leading-6 text-ink-3">
            {existing ? 'Welcome back! Enter your password to continue.' : "You're creating a new Creators.app account."}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Field
            type={show ? 'text' : 'password'}
            value={pw}
            onChange={(v) => {
              setPw(v)
              setError(null)
            }}
            placeholder={existing ? 'Enter your password' : 'Create a password'}
            error={!!error}
            right={
              <button onClick={() => setShow(!show)} className="ml-2">
                {show ? <EyeOff className="size-5 text-ink-2" /> : <Eye className="size-5 text-ink-2" />}
              </button>
            }
          />
          {error ? (
            <ErrorNote>{error}</ErrorNote>
          ) : (
            !existing && (
              <p className="font-inter text-xs leading-[14.5px] text-muted">
                Use 8+ characters with a mix of letters, numbers &amp; symbols.
              </p>
            )
          )}
          {existing && (
            <div className="flex justify-end">
              <button
                onClick={() => {
                  set({ stage: 'reset-request' })
                  nav('/auth/reset')
                }}
                className="text-base font-semibold leading-6 text-ink"
              >
                Forgot password?
              </button>
            </div>
          )}
        </div>
        <Btn variant={pw ? 'primary' : 'disabled'} onClick={submit} disabled={!pw}>
          {existing ? 'Log In' : 'Create Account'}
        </Btn>
      </div>
    </AuthCard>
  )
}

/* ---------- 3e: OTP ---------- */
function Otp() {
  const { phone, otpError, set } = useApp()
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', ''])
  const [error, setError] = useState(otpError)
  const [count, setCount] = useState(30)
  useEffect(() => {
    if (count <= 0) return
    const t = setTimeout(() => setCount((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [count])
  const nav = useNavigate()

  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[i] = d
    setDigits(next)
    if (d && i < 5) {
      const el = document.getElementById(`otp-${i + 1}`)
      el?.focus()
    }
  }

  const code = digits.join('')
  const submit = () => {
    if (code === '123456') {
      set({ stage: 'profile' })
      nav('/profile')
    } else {
      setError(true)
      set({ otpError: true })
    }
  }

  return (
    <AuthCard>
      <div className="flex flex-col gap-6 p-12">
        <BackRow onClick={() => { set({ stage: 'choice' }); nav('/auth') }} />
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-medium leading-7 text-ink-2">Enter verification code</h2>
          <p className="text-base leading-6 text-ink-3">We sent a 6-digit code to {phone || '+91 98765 43210'}.</p>
        </div>
        <div className="flex justify-between">
          {digits.map((d, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Backspace' && !d && i > 0) document.getElementById(`otp-${i - 1}`)?.focus()
              }}
              className={`h-14 w-14 rounded-lg border bg-white text-center font-inter text-xl font-medium ${
                error ? 'border-[1.5px] border-[#db332e] text-[#db332e]' : 'border-line text-ink'
              }`}
              inputMode="numeric"
              maxLength={1}
            />
          ))}
        </div>
        {error && <ErrorNote>That code didn't match. Try again.</ErrorNote>}
        <div className="flex items-center justify-center gap-1">
          <span className="text-xs leading-4 text-ink-3">Didn't get a code?</span>
          <span className="text-xs leading-4 text-ink-2">{count > 0 ? `Resend in 00:${String(count).padStart(2, '0')}` : 'Resend'}</span>
        </div>
        <Btn variant={code.length === 6 ? 'primary' : 'disabled'} onClick={submit} disabled={code.length !== 6}>
          Verify
        </Btn>
      </div>
    </AuthCard>
  )
}

/* ---------- 3b-recovery ---------- */
function Reset() {
  const { email, stage, set } = useApp()
  const nav = useNavigate()
  const sent = stage === 'reset-sent'
  return (
    <AuthCard>
      <div className="flex flex-col gap-6 p-12">
        <BackRow onClick={() => { set({ stage: 'password' }); nav('/auth/password') }} />
        <EmailChip email={email || 'aanya@example.com'} onEdit={() => { set({ stage: 'choice' }); nav('/auth') }} />
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-medium leading-7 text-ink-2">{sent ? 'Check your inbox' : 'Reset your password'}</h2>
          <p className="text-base leading-6 text-ink-3">
            {sent
              ? `We've sent a password reset link to ${email || 'aanya@example.com'}.`
              : "We'll send a reset link to the email above."}
          </p>
        </div>
        {sent ? (
          <>
            <Btn
              variant="primary"
              onClick={() => {
                set({ stage: 'reset-password' })
                nav('/auth/reset-password')
              }}
            >
              Set a new password
            </Btn>
            <button
              onClick={() => { set({ stage: 'password' }); nav('/auth/password') }}
              className="text-center text-base font-semibold leading-6 text-ink-3"
            >
              Back to Log In
            </button>
          </>
        ) : (
          <Btn
            variant="primary"
            onClick={() => {
              set({ stage: 'reset-sent' })
              nav('/auth/reset')
            }}
          >
            Send Reset Link
          </Btn>
        )}
        {sent && <p className="text-center font-inter text-[13px] leading-[15.7px] text-muted">Didn't get it? Resend link</p>}
      </div>
    </AuthCard>
  )
}

/* ---------- reset: set new password ---------- */
function NewPassword() {
  const { email, set } = useApp()
  const [pw, setPw] = useState('')
  const [confirm, setConfirm] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const nav = useNavigate()

  const eye = (
    <button onClick={() => setShow(!show)} className="ml-2">
      {show ? <EyeOff className="size-5 text-ink-2" /> : <Eye className="size-5 text-ink-2" />}
    </button>
  )

  const submit = () => {
    if (!passwordOk(pw)) {
      setError('Password must be 8+ characters and include a letter, a number, and a symbol.')
      return
    }
    if (pw !== confirm) {
      setError('Passwords do not match.')
      return
    }
    setError(null)
    setDone(true)
  }

  if (done) {
    return (
      <AuthCard>
        <div className="flex flex-col gap-6 p-12">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-medium leading-7 text-ink-2">Password updated</h2>
            <p className="text-base leading-6 text-ink-3">
              Your password has been changed. Log in with your new password.
            </p>
          </div>
          <Btn
            variant="primary"
            onClick={() => {
              set({ stage: 'password' })
              nav('/auth/password')
            }}
          >
            Back to Log In
          </Btn>
        </div>
      </AuthCard>
    )
  }

  return (
    <AuthCard>
      <div className="flex flex-col gap-6 p-12">
        <BackRow
          onClick={() => {
            set({ stage: 'reset-sent' })
            nav('/auth/reset')
          }}
        />
        <EmailChip
          email={email || 'aanya@example.com'}
          onEdit={() => {
            set({ stage: 'choice' })
            nav('/auth')
          }}
        />
        <div className="flex flex-col gap-1">
          <h2 className="text-lg font-medium leading-7 text-ink-2">Set a new password</h2>
          <p className="text-base leading-6 text-ink-3">Choose a new password for your account.</p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Field
              type={show ? 'text' : 'password'}
              value={pw}
              onChange={(v) => {
                setPw(v)
                setError(null)
              }}
              placeholder="New password"
              error={!!error}
              right={eye}
            />
            <p className="font-inter text-xs leading-[14.5px] text-gray-500">
              Use 8+ characters with a mix of letters, numbers &amp; symbols.
            </p>
          </div>
          <Field
            type={show ? 'text' : 'password'}
            value={confirm}
            onChange={(v) => {
              setConfirm(v)
              setError(null)
            }}
            placeholder="Confirm new password"
            error={!!error}
            right={eye}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
          />
          {error && <ErrorNote>{error}</ErrorNote>}
        </div>
        <Btn variant={pw && confirm ? 'primary' : 'disabled'} onClick={submit} disabled={!pw || !confirm}>
          Update Password
        </Btn>
      </div>
    </AuthCard>
  )
}

const ROUTE_STAGE: Record<string, AuthStage> = {
  '/auth': 'choice',
  '/auth/password': 'password',
  '/auth/otp': 'otp',
  '/auth/reset': 'reset-request',
  '/auth/reset-password': 'reset-password',
}

export function AuthFlow() {
  const stage = useApp((s) => s.stage)
  const set = useApp((s) => s.set)
  const { pathname } = useLocation()

  // Keep the store stage in sync with the URL so deep links and stale
  // persisted state always render the screen the route implies.
  useEffect(() => {
    const want = ROUTE_STAGE[pathname]
    if (!want) return
    if (want === 'reset-request' && stage === 'reset-sent') return
    if (stage !== want) set({ stage: want })
  }, [pathname, stage, set])

  const body =
    stage === 'password' ? (
      <Password />
    ) : stage === 'otp' ? (
      <Otp />
    ) : stage === 'reset-request' || stage === 'reset-sent' ? (
      <Reset />
    ) : stage === 'reset-password' ? (
      <NewPassword />
    ) : (
      <Choice />
    )
  return (
    <div className="relative min-h-screen">
      <AuthBackdrop />
      <div className="relative z-10 flex min-h-screen items-center justify-center py-10">{body}</div>
    </div>
  )
}
