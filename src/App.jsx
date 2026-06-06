import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CivDetail from './pages/CivDetail'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/civ/:id" element={<CivDetail />} />
      </Routes>
    </BrowserRouter>
  )
}
