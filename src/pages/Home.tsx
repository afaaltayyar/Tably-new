import { Button, ButtonOutline } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Upload, Plus, FileSpreadsheet } from 'lucide-react'
import KpiStrip from '@/components/KpiStrip'
import { useEffect, useState } from 'react'
import { KPIs, kpi_asof } from '@/lib/rpc'
export default function Home(){
  const [data,setData]=useState<KPIs|null>(null)
  useEffect(()=>{ kpi_asof({ org_id:'demo', asof:'2025-08' }).then(setData) },[])
  return (<div className="space-y-6">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      <Button className="flex items-center gap-2"><Plus className="w-4 h-4"/> إضافة قيد</Button>
      <Button className="flex items-center gap-2"><Upload className="w-4 h-4"/> رفع كشف بنكي</Button>
      <ButtonOutline className="flex items-center gap-2"><FileSpreadsheet className="w-4 h-4"/> فاتورة جديدة</ButtonOutline>
      <ButtonOutline>تقرير الأرباح والخسائر</ButtonOutline>
    </div>
    {data && <KpiStrip data={data}/>}
    <div className="grid md:grid-cols-2 gap-6">
      <Card><div className="font-semibold mb-2">آخر الأحداث</div><ul className="space-y-2 text-sm">
        <li>• تمت مطابقة بنك الراجحي لشهر أغسطس</li><li>• تم إصدار فاتورة عميل #1023</li><li>• تمت تسوية رصيد مورد النور للتوريد</li></ul></Card>
      <Card><div className="font-semibold mb-2">مهام قريبة</div><ul className="space-y-2 text-sm">
        <li>• إقفال شهر أغسطس — خلال 3 أيام</li><li>• رفع إقرار ضريبة — 15 سبتمبر</li><li>• مراجعة ميزان المراجعة</li></ul></Card>
    </div></div>)
}