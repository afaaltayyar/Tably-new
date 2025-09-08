import { supabase } from './supabase'
export type KPIs = { bank_balance:number; ar_balance:number; ap_balance:number; revenue_ytd:number; expense_ytd:number; pnl_ytd:number; bank_change_ytd:number; ar_change_ytd:number; ap_change_ytd:number; mom?:{bank?:number; ar?:number; ap?:number; pnl?:number} }
export type SeriesPoint = { month:string; revenue:number; expenses:number; net:number }
export type CashPoint = { month:string; operating_in:number; operating_out:number; net_cashflow:number }

const monthsBack=(n:number)=>{ const a:string[]=[]; const now=new Date(); for(let i=n-1;i>=0;i--){ const d=new Date(now.getFullYear(), now.getMonth()-i, 1); a.push(d.toLocaleString('ar',{month:'long',year:'numeric'})) } return a }
const mockKpi:KPIs={ bank_balance:1250000, ar_balance:320000, ap_balance:210000, revenue_ytd:1850000, expense_ytd:1320000, pnl_ytd:530000, bank_change_ytd:240000, ar_change_ytd:30000, ap_change_ytd:-15000, mom:{bank:3.2, ar:-1.1, ap:0.8, pnl:2.4} }
const months=monthsBack(6)
const mockPnlSeries:SeriesPoint[]=months.map((m,i)=>{ const revenue=250000+i*15000+(i%2?15000:-10000); const expenses=180000+i*12000+(i%3?8000:12000); return {month:m,revenue,expenses,net:revenue-expenses} })
const mockCash:CashPoint[]=months.map((m,i)=>{ const operating_in=200000+i*12000; const operating_out=170000+i*10000+(i%2?5000:0); return {month:m,operating_in,operating_out,net_cashflow:operating_in-operating_out} })

export async function kpi_asof(_: {org_id:string; asof:string; currency?:string; cost_center?:string; segment?:string}): Promise<KPIs> {
  if(!supabase) return mockKpi; const { data, error } = await supabase.rpc('kpi_asof', _); if(error||!data) return mockKpi; return data as KPIs
}
export async function pnl_series_last6(_: {org_id:string; asof:string; currency?:string}): Promise<SeriesPoint[]>{
  if(!supabase) return mockPnlSeries; const { data, error }=await supabase.rpc('pnl_series_last6', _); if(error||!data) return mockPnlSeries; return data as SeriesPoint[]
}
export async function cashflow_series_last6(_: {org_id:string; asof:string; currency?:string}): Promise<CashPoint[]>{
  if(!supabase) return mockCash; const { data, error }=await supabase.rpc('cashflow_series_last6', _); if(error||!data) return mockCash; return data as CashPoint[]
}