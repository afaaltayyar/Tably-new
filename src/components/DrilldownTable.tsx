type Row={ date:string; doc:string; entry:string; memo:string; debit:number; credit:number; balance:number }
const fmt=(n:number)=> n.toLocaleString('ar-SA')
const sample:Row[]=[ {date:'2025-03-03',doc:'#INV-1023',entry:'قيد 584',memo:'تحصيل عميل',debit:0,credit:12000,balance:108000},
  {date:'2025-03-09',doc:'#BILL-773',entry:'قيد 602',memo:'دفع مورد',debit:5000,credit:0,balance:103000}, ]
export default function DrilldownTable(){
  return (<div className="card"><div className="mb-2 font-semibold">تفاصيل الحركة</div><div className="overflow-x-auto">
    <table className="min-w-full text-sm"><thead><tr className="text-left text-slate-600">
      <th className="p-2">التاريخ</th><th className="p-2">المستند</th><th className="p-2">القيد</th><th className="p-2">البيان</th><th className="p-2">مدين</th><th className="p-2">دائن</th><th className="p-2">الرصيد</th></tr></thead>
      <tbody>{sample.map((r,i)=>(<tr key={i} className="border-t">
        <td className="p-2">{r.date}</td><td className="p-2">{r.doc}</td><td className="p-2">{r.entry}</td><td className="p-2">{r.memo}</td>
        <td className="p-2">{fmt(r.debit)}</td><td className="p-2">{fmt(r.credit)}</td><td className="p-2">{fmt(r.balance)}</td></tr>))}</tbody>
    </table></div></div>)
}