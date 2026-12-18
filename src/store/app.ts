import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type AuthMethod = 'email' | 'phone'
export type CallState = 'scheduled' | 'join' | 'live'
export type AuthStage =
  | 'choice'
  | 'password'
  | 'otp'
  | 'reset-request'
  | 'reset-sent'
  | 'reset-password'
  | 'profile'
  | 'website'

interface AppState {
  stage: AuthStage
  method: AuthMethod
  email: string
  phone: string
  accountExists: boolean | null
  otpError: boolean
  usernameError: boolean
  uploadError: string | null
  cropOpen: 'idle' | 'crop' | 'failed'
  firstName: string
  lastName: string
  username: string
  avatar: string | null
  color: string
  font: string
  callState: CallState
  introSeen: boolean
  set: (p: Partial<AppState>) => void
  reset: () => void
}

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      stage: 'choice',
      method: 'email',
      email: '',
      phone: '',
      accountExists: null,
      otpError: false,
      usernameError: false,
      uploadError: null,
      cropOpen: 'idle',
      firstName: '',
      lastName: '',
      username: '',
      avatar: null,
      color: 'purple',
      font: 'Geist',
      callState: 'scheduled',
      introSeen: false,
      set: (p) => set(p),
      reset: () =>
        set({
          stage: 'choice',
          method: 'email',
          email: '',
          phone: '',
          accountExists: null,
          otpError: false,
          usernameError: false,
          uploadError: null,
          cropOpen: 'idle',
        }),
    }),
    { name: 'creators-app' },
  ),
)
