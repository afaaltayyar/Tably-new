import { Card } from '@/components/ui/card'
export default function IncomeStatement(){
  return (<Card><div className="mb-2 font-semibold">قائمة الدخل (مثال عرض — للربط لاحقًا)</div>
    <table className="w-full text-sm"><tbody>
      <tr><td className="p-1">الإيرادات</td><td className="p-1 text-end">1,850,000</td></tr>
      <tr><td className="p-1">المصروفات</td><td className="p-1 text-end">1,320,000</td></tr>
      <tr className="font-semibold border-t"><td className="p-1">صافي الربح</td><td className="p-1 text-end text-emerald-600">530,000</td></tr>
    </tbody></table></Card>)
}