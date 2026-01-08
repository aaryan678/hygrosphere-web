import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import Problem from './pages/Problem'
import Solution from './pages/Solution'
import Technology from './pages/Technology'
import Impact from './pages/Impact'
import Business from './pages/Business'
import Evidence from './pages/Evidence'
import Vision from './pages/Vision'
import Team from './pages/Team'

function App() {
  return (
    <>
      <ScrollToTop />
      <Navigation />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/problem" element={<Problem />} />
          <Route path="/solution" element={<Solution />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/business" element={<Business />} />
          <Route path="/evidence" element={<Evidence />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/team" element={<Team />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App

