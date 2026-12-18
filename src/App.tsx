import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthFlow } from '@/pages/AuthFlow'
import { Profile } from '@/pages/Profile'
import { Website } from '@/pages/Website'
import { Landing } from '@/pages/Landing'
import { Bookings, BookingsIntro } from '@/pages/Bookings'
import { Availability } from '@/pages/Availability'
import { Home } from '@/pages/Home'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<AuthFlow />} />
        <Route path="/auth/password" element={<AuthFlow />} />
        <Route path="/auth/otp" element={<AuthFlow />} />
        <Route path="/auth/reset" element={<AuthFlow />} />
        <Route path="/auth/reset-password" element={<AuthFlow />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/website" element={<Website />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<Bookings />} />
        <Route path="/dashboard/intro" element={<BookingsIntro />} />
        <Route path="/availability" element={<Availability />} />
        <Route path="*" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  )
}
