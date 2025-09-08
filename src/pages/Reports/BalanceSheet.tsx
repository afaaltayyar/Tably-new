import { Card } from '@/components/ui/card'
export default function BalanceSheet(){
  return (<Card><div className="mb-2 font-semibold">الميزانية العمومية (مثال عرض — للربط لاحقًا)</div>
    <div className="grid md:grid-cols-3 gap-4 text-sm">
      <div><div className="font-semibold mb-1">الأصول</div><ul className="space-y-1"><li>نقدية: 1,250,000</li><li>ذمم مدينة: 320,000</li></ul></div>
      <div><div className="font-semibold mb-1">الخصوم</div><ul className="space-y-1"><li>ذمم دائنين: 210,000</li></ul></div>
      <div><div className="font-semibold mb-1">حقوق الملكية</div><ul className="space-y-1"><li>رأس المال + الأرباح المبقاة...</li></ul></div>
    </div></Card>)
}