import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ReportLost from './pages/ReportLost.jsx'
import ReportFound from './pages/ReportFound.jsx'
import Browse from './pages/Browse.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/report-lost" element={<ReportLost />} />
      <Route path="/report-found" element={<ReportFound />} />
      <Route path="/browse" element={<Browse />} />
    </Routes>
  )
}

export default App