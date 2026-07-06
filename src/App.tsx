import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Gateway from '@/components/Gateway'
import CommercialPage from '@/pages/CommercialPage'
import ResidentialPage from '@/pages/ResidentialPage'
import CalculatorPage from '@/pages/CalculatorPage'
import PrivacyPage from '@/pages/PrivacyPage'
import TermsPage from '@/pages/TermsPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Gateway />} />
        <Route path="/commercial" element={<CommercialPage />} />
        <Route path="/residential" element={<ResidentialPage />} />
        <Route path="/calculator" element={<CalculatorPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
