// Mock data mirroring the Figma "Bookings" section content.

export interface FanRequest {
  id: string
  name: string
  handle: string
  initials: string
  avatar?: string
  avatarBg: string
  type: 'Video' | 'Voice'
  minutes: number
  price: number
  when: string
  note?: string
  meta?: string
  conflict?: string
  respondIn?: string
  fanSince?: string
  status: 'pending' | 'accepted' | 'declined'
}

export interface UpcomingCall {
  id: string
  name: string
  initials: string
  avatar?: string
  avatarBg: string
  day: string
  dayNum: string
  today?: boolean
  time: string
  type: 'Video' | 'Voice'
  minutes: number
  price: number
  startsIn?: string
}

export const requests: FanRequest[] = [
  {
    id: 'r1',
    name: 'Priya Sharma',
    handle: '@priya.wellness',
    initials: 'P',
    avatarBg: '#f5f6f9',
    type: 'Video',
    minutes: 30,
    price: 1500,
    when: 'Thu, Oct 8 · 4:00 – 4:30 PM',
    meta: 'First-time booking',
    conflict: '1 other request for this time · the first one you accept gets the slot',
    note: '"Excited to chat about my wellness routine — first time booking!"',
    respondIn: '22h',
    fanSince: 'Fan since Aug 2026',
    status: 'pending',
  },
  {
    id: 'r2',
    name: 'Rohan Mehta',
    handle: '@rohan.lifts',
    initials: 'R',
    avatarBg: '#f5f6f9',
    type: 'Voice',
    minutes: 15,
    price: 800,
    when: 'Fri, Oct 9 · 11:00 – 11:15 AM',
    meta: 'Booked 2 calls before',
    note: '"Quick fitness Q&A, following up on your last reel."',
    respondIn: '40h',
    fanSince: 'Fan since Mar 2026',
    status: 'pending',
  },
]

export const upcoming: UpcomingCall[] = [
  {
    id: 'u1',
    name: 'Kabir Singh',
    initials: 'K',
    avatarBg: '#f5f6f9',
    day: 'TODAY',
    dayNum: '5',
    today: true,
    time: '4:00 – 4:30 PM',
    type: 'Video',
    minutes: 30,
    price: 1500,
    startsIn: 'Starts in 2h 15m',
  },
  {
    id: 'u2',
    name: 'Ananya Rao',
    initials: 'A',
    avatarBg: '#f5f6f9',
    day: 'WED',
    dayNum: '7',
    time: '6:00 – 6:15 PM',
    type: 'Voice',
    minutes: 15,
    price: 800,
  },
  {
    id: 'u3',
    name: 'Meera Iyer',
    initials: 'M',
    avatarBg: '#f5f6f9',
    day: 'SAT',
    dayNum: '10',
    time: '12:00 – 12:30 PM',
    type: 'Video',
    minutes: 30,
    price: 1500,
  },
]

export interface DayHours {
  day: string
  enabled: boolean
  blocks: string[]
}

export const weeklyHours: DayHours[] = [
  { day: 'Monday', enabled: true, blocks: ['10:00 AM – 1:00 PM', '3:00 – 6:00 PM'] },
  { day: 'Tuesday', enabled: true, blocks: ['10:00 AM – 1:00 PM', '2:00 – 6:00 PM'] },
  { day: 'Wednesday', enabled: true, blocks: ['10:00 AM – 6:00 PM'] },
  { day: 'Thursday', enabled: true, blocks: ['11:00 AM – 1:00 PM', '2:00 – 6:00 PM'] },
  { day: 'Friday', enabled: true, blocks: ['10:00 AM – 4:00 PM'] },
  { day: 'Saturday', enabled: true, blocks: ['11:00 AM – 2:00 PM'] },
  { day: 'Sunday', enabled: false, blocks: [] },
]

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`
