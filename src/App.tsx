import { Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Dashboard } from './pages/Dashboard'
import { Library } from './pages/Library'
import { Gallery } from './pages/Gallery'
import { Members } from './pages/Members'
import { CalendarPage } from './pages/CalendarPage'
import { Announcements } from './pages/Announcements'
import { Profile } from './pages/Profile'
import { Admin } from './pages/Admin'

export default function App() {
  return <Routes><Route element={<SiteLayout />}>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/library" element={<Library />} />
    <Route path="/gallery" element={<Gallery />} />
    <Route path="/members" element={<Members />} />
    <Route path="/calendar" element={<CalendarPage />} />
    <Route path="/announcements" element={<Announcements />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/admin" element={<Admin />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Route></Routes>
}
