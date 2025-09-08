import { Routes, Route } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Reports from './pages/Reports'
import Drilldown from './pages/Drilldown'
import Settings from './pages/Settings'
import CFO from './pages/CFO'
export default function App(){ return (<AppLayout>
  <Routes><Route path="/" element={<Home/>}/><Route path="/dashboard" element={<Dashboard/>}/>
    <Route path="/reports" element={<Reports/>}/><Route path="/drilldown" element={<Drilldown/>}/>
    <Route path="/settings" element={<Settings/>}/><Route path="/cfo" element={<CFO/>}/></Routes>
</AppLayout>) }