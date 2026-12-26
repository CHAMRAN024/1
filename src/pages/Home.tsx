import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, BookOpen, Compass, ShieldCheck } from 'lucide-react'
export function Home() {
  return <div className="home">
    <section className="hero">
      <video className="hero-video" autoPlay muted loop playsInline poster="/assets/images/01-hero-background.webp"><source src="/assets/videos-ready/hero-intro.mp4" type="video/mp4"/></video>
      <div className="hero-shade"/>
      <motion.div className="hero-content" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
        <span className="eyebrow">حلقه خصوصی اعضا</span><h1>آگاهی، <em>ایمان،</em><br/>حرکت.</h1>
        <p>فضایی برای یادگیری، هم‌فکری و حرکت آگاهانه؛ در مسیر اندیشه و مسئولیت.</p>
        <div className="actions"><Link className="button primary" to="/login">ورود به حلقه <ArrowLeft size={17}/></Link><a className="button ghost" href="#about">شناخت حلقه</a></div>
      </motion.div>
      <div className="hero-caption">CHAMRAN / PRIVATE COMMUNITY</div>
    </section>
    <section id="about" className="intro-section"><div><span className="eyebrow">درباره حلقه</span><h2>اندیشه، وقتی ارزشمند است که به حرکت برسد.</h2><p className="muted">CHAMRAN بستری خصوصی برای اعضاست؛ برای مطالعه، گفت‌وگو، برنامه‌ریزی و ثبت مسیر جمعی.</p></div>
      <div className="value-grid"><article><BookOpen/><b>آگاهی</b><p>کتابخانه‌ای برای رشد و یادگیری.</p></article><article><Compass/><b>ایمان</b><p>جهت‌گیری بر پایه معنا و مسئولیت.</p></article><article><ShieldCheck/><b>حرکت</b><p>تبدیل اندیشه به اقدام جمعی.</p></article></div>
    </section>
    <section className="video-strip"><video autoPlay muted loop playsInline><source src="/assets/videos-ready/islamic-world.mp4" type="video/mp4"/></video><div><span className="eyebrow">یک مسیر مشترک</span><h2>با هم می‌آموزیم؛ با هم می‌سازیم.</h2><Link to="/login" className="text-link">ورود اعضا <ArrowLeft size={16}/></Link></div></section>
  </div>
}
