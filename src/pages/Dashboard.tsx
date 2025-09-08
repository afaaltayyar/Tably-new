import { useEffect, useState } from 'react'
import KpiStrip from '@/components/KpiStrip'
import PnLAreaChart from '@/components/charts/PnLAreaChart'
import CashflowBars from '@/components/charts/CashflowBars'
import { KPIs, SeriesPoint, CashPoint, kpi_asof, pnl_series_last6, cashflow_series_last6 } from '@/lib/rpc'
export default function Dashboard(){
  const [kpi,setKpi]=useState<KPIs|null>(null); const [pnl,setPnl]=useState<SeriesPoint[]>([]); const [cash,setCash]=useState<CashPoint[]>([])
  useEffect(()=>{ const params={ org_id:'demo', asof:'2025-08' }; kpi_asof(params).then(setKpi); pnl_series_last6(params).then(setPnl); cashflow_series_last6(params).then(setCash) },[])
  return (<div className="space-y-6">{kpi && <KpiStrip data={kpi}/>}<div className="grid lg:grid-cols-2 gap-6"><PnLAreaChart data={pnl}/><CashflowBars data={cash}/></div></div>)
}