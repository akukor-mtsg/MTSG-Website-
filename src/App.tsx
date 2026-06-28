import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Gateway from '@/components/Gateway'
import CommercialPage from '@/pages/CommercialPage'
import ResidentialPage from '@/pages/ResidentialPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Gateway />} />
        <Route path="/commercial" element={<CommercialPage />} />
        <Route path="/residential" element={<ResidentialPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
