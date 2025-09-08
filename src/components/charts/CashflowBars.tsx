import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from 'recharts'
import { CashPoint } from '@/lib/rpc'
export default function CashflowBars({data}:{data:CashPoint[]}){
  return (<div className="card"><div className="mb-2 font-semibold">التدفق النقدي — آخر ٦ أشهر</div>
    <div style={{width:'100%',height:320}}><ResponsiveContainer><BarChart data={data}>
      <CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="month"/><YAxis/><Tooltip formatter={(v:number)=> v.toLocaleString('ar-SA')}/><ReferenceLine y={0} stroke="#888"/>
      <Bar dataKey="operating_in" name="تشغيلي داخل"/><Bar dataKey="operating_out" name="تشغيلي خارج"/><Bar dataKey="net_cashflow" name="صافي التدفق"/>
    </BarChart></ResponsiveContainer></div></div>)
}