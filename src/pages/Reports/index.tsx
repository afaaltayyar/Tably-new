import IncomeStatement from './IncomeStatement'
import BalanceSheet from './BalanceSheet'
import Cashflow from './Cashflow'
import TrialBalance from './TrialBalance'
export default function Reports(){ return (<div className="space-y-6"><IncomeStatement/><BalanceSheet/><Cashflow/><TrialBalance/></div>) }