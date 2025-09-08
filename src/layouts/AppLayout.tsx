import { ReactNode, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BarChart2, Home, FileText, Layers, Settings, Briefcase } from 'lucide-react'
export default function AppLayout({children}:{children:ReactNode}){
  const nav=[ {to:'/',label:'الرئيسية',icon:<Home className="w-5 h-5"/>},
    {to:'/dashboard',label:'لوحة التحكم',icon:<BarChart2 className="w-5 h-5"/>},
    {to:'/reports',label:'التقارير',icon:<FileText className="w-5 h-5"/>},
    {to:'/drilldown',label:'تفاصيل',icon:<Layers className="w-5 h-5"/>},
    {to:'/cfo',label:'خدمة CFO',icon:<Briefcase className="w-5 h-5"/>},
    {to:'/settings',label:'الإعدادات',icon:<Settings className="w-5 h-5"/>} ]
  const loc=useLocation(); const [lang,setLang]=useState<'ar'|'en'>('ar')
  const toggleLang=()=>{ const html=document.documentElement; if(lang==='ar'){ setLang('en'); html.setAttribute('lang','en'); html.setAttribute('dir','ltr') } else { setLang('ar'); html.setAttribute('lang','ar'); html.setAttribute('dir','rtl') } }
  return (<div className="min-h-screen grid grid-cols-[260px_1fr]">
    <aside className="bg-white border-l p-4"><div className="text-2xl font-bold mb-6">Tably</div>
      <nav className="flex flex-col gap-1">{nav.map(n=>{ const active=loc.pathname===n.to; return (
        <Link key={n.to} to={n.to} className={`flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 ${active?'bg-slate-100':''}`}>{n.icon}<span>{n.label}</span></Link>)})}
      </nav><div className="mt-6"><button className="btn-outline w-full" onClick={toggleLang}>{lang==='ar'?'English':'العربية'}</button></div></aside>
    <main className="p-6">{children}</main></div>)
}