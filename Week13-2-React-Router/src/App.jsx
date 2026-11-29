import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Overview from './pages/Overview'
import Demonstrations from './pages/Demonstrations'
import { Demo1, Demo2, Demo3, Demo4, Demo5, Demo6, Demo7, Demo8 } from './pages/Demos'

export default function App() {
  const [authenticated, setAuthenticated] = useState(false)
  return <Routes>
    <Route element={<Layout/>}>
      <Route index element={<Overview/>}/>
      <Route path="demonstrations" element={<Demonstrations/>}/>
      <Route path="demo-01/*" element={<Demo1/>}/>
      <Route path="demo-02/*" element={<Demo2/>}/>
      <Route path="demo-03/*" element={<Demo3/>}/>
      <Route path="demo-04/*" element={<Demo4/>}/>
      <Route path="demo-05/*" element={<Demo5/>}/>
      <Route path="demo-06" element={<Demo6/>}/>
      <Route path="demo-07/*" element={<Demo7 authenticated={authenticated} setAuthenticated={setAuthenticated}/>}/>
      <Route path="demo-08/*" element={<Demo8/>}/>
      <Route path="*" element={<Navigate to="/" replace/>}/>
    </Route>
  </Routes>
}
