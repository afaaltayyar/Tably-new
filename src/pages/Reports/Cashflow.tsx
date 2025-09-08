import { Card } from '@/components/ui/card'
export default function Cashflow(){
  return (<Card><div className="mb-2 font-semibold">كشف التدفق النقدي (مثال عرض — للربط لاحقًا)</div>
    <ul className="text-sm space-y-1"><li>التدفق التشغيلي: +30,000</li><li>التدفق الاستثماري: −10,000</li><li>التدفق التموِيلي: +5,000</li></ul>
  </Card>)
}