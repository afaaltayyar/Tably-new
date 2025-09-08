import { ReactNode } from 'react'
import { Card } from '@/components/ui/card'
export function KpiCard({label,value,sub,icon,delta}:{label:string; value:string; sub?:string; icon?:ReactNode; delta?:string}){
  return (<Card className="kpi gap-1">
    <div className="flex items-center justify-between"><div className="label">{label}</div><div>{icon}</div></div>
    <div className="value">{value}</div>
    <div className="flex items-center gap-2">{sub && <div className="sub">{sub}</div>}{delta && <div className="text-xs text-emerald-600">▲ {delta}</div>}</div>
  </Card>)
}