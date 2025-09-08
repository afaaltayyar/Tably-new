import { CircleDollarSign, Users, Handshake, LineChart } from 'lucide-react'
import { KpiCard } from './KpiCard'
import { KPIs } from '@/lib/rpc'
const fmt=(n:number)=> n.toLocaleString('ar-SA', { maximumFractionDigits:0 })
export default function KpiStrip({data}:{data:KPIs}){
  return (<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
    <KpiCard label="رصيد البنك" value={`${fmt(data.bank_balance)} ر.س`} sub="تغير YTD" delta={`${data.mom?.bank ?? 0}%`} icon={<CircleDollarSign className="w-5 h-5 text-accent"/>}/>
    <KpiCard label="المدينون" value={`${fmt(data.ar_balance)} ر.س`} sub="تغير YTD" delta={`${data.mom?.ar ?? 0}%`} icon={<Users className="w-5 h-5 text-accent"/>}/>
    <KpiCard label="الدائنون" value={`${fmt(data.ap_balance)} ر.س`} sub="تغير YTD" delta={`${data.mom?.ap ?? 0}%`} icon={<Handshake className="w-5 h-5 text-accent"/>}/>
    <KpiCard label="صافي الربح (YTD)" value={`${fmt(data.pnl_ytd)} ر.س`} sub="مقارنة شهرية" delta={`${data.mom?.pnl ?? 0}%`} icon={<LineChart className="w-5 h-5 text-accent"/>}/>
  </div>)
}