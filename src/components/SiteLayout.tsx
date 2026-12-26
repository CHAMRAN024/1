import { NavLink, Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, CalendarDays, Camera, Home, LayoutDashboard, LogIn, Megaphone, Users } from 'lucide-react'

const links = [
  { to: '/', label: 'خانه', icon: Home },
  { to: '/dashboard', label: 'داشبورد', icon: LayoutDashboard },
  { to: '/library', label: 'کتابخانه', icon: BookOpen },
  { to: '/calendar', label: 'تقویم', icon: CalendarDays },
  { to: '/gallery', label: 'گالری', icon: Camera },
  { to: '/members', label: 'اعضا', icon: Users },
  { to: '/announcements', label: 'اطلاعیه‌ها', icon: Megaphone },
]
export function SiteLayout() {
  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#/"><span className="brand-mark">چ</span><span><b>CHAMRAN</b><small>آگاهی، ایمان، حرکت</small></span></a>
      <nav>{links.map(({to,label,icon:Icon}) => <NavLink key={to} to={to} end={to==='/'}><Icon size={16}/>{label}</NavLink>)}</nav>
      <NavLink className="login-link" to="/login"><LogIn size={16}/> ورود اعضا</NavLink>
    </header>
    <motion.main className="page-wrap" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.45}}><Outlet /></motion.main>
    <footer>حلقه شهید چمران <span>•</span> آگاهی، ایمان، حرکت</footer>
  </div>
}
