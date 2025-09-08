import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from 'recharts'
import { SeriesPoint } from '@/lib/rpc'
export default function PnLAreaChart({data}:{data:SeriesPoint[]}){
  return (<div className="card"><div className="mb-2 font-semibold">الأرباح والخسائر — آخر ٦ أشهر</div>
    <div style={{width:'100%',height:320}}><ResponsiveContainer><AreaChart data={data}>
      <defs><linearGradient id="rev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopOpacity={0.4}/><stop offset="95%" stopOpacity={0}/></linearGradient>
        <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopOpacity={0.4}/><stop offset="95%" stopOpacity={0}/></linearGradient></defs>
      <CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="month"/><YAxis/><Tooltip formatter={(v:number)=> v.toLocaleString('ar-SA')}/><ReferenceLine y={0} stroke="#888"/>
      <Area type="monotone" dataKey="revenue" name="الإيرادات" fillOpacity={1} fill="url(#rev)" strokeWidth={2}/>
      <Area type="monotone" dataKey="expenses" name="المصروفات" fillOpacity={1} fill="url(#exp)" strokeWidth={2}/>
    </AreaChart></ResponsiveContainer></div></div>)
}