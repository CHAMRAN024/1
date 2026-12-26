import { FormEvent, useState } from 'react'
import { LockKeyhole } from 'lucide-react'
import { toast } from 'sonner'
export function Login() {
  const [email,setEmail] = useState(''); const [password,setPassword] = useState('')
  function submit(e: FormEvent) { e.preventDefault(); toast.info('اتصال ورود به Supabase در مرحله بعد فعال می‌شود.'); }
  return <section className="narrow-page"><div className="panel login-panel"><span className="icon-orb"><LockKeyhole/></span><span className="eyebrow">دسترسی اعضا</span><h1>ورود به حلقه</h1><p className="muted">حساب کاربری توسط مدیر ایجاد می‌شود؛ ثبت‌نام عمومی فعال نیست.</p><form onSubmit={submit}><label>ایمیل<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com"/></label><label>گذرواژه<input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="گذرواژه"/></label><button className="button primary full" type="submit">ورود امن</button></form></div></section>
}
