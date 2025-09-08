import { Card } from '@/components/ui/card'
export default function TrialBalance(){
  return (<Card><div className="mb-2 font-semibold">ميزان المراجعة (مثال عرض — للربط لاحقًا)</div>
    <table className="w-full text-sm"><thead><tr className="text-left text-slate-600">
      <th className="p-1">الحساب</th><th className="p-1">مدين</th><th className="p-1">دائن</th><th className="p-1">الرصيد</th></tr></thead>
      <tbody><tr><td className="p-1">1100 نقدية</td><td className="p-1">—</td><td className="p-1">—</td><td className="p-1">1,250,000</td></tr></tbody>
    </table></Card>)
}