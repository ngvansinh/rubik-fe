import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DarkModeProvider } from './contexts/DarkModeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CFOPIntro from './pages/CFOPIntro';
import Cross from './pages/Cross';
import F2L from './pages/F2L';
import OLL from './pages/OLL';
import PLL from './pages/PLL';
import Quiz from './pages/Quiz';
import './App.css';

function App() {
  return (
    <DarkModeProvider>
      <Router>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cfop-intro" element={<CFOPIntro />} />
            <Route path="/cross" element={<Cross />} />
            <Route path="/f2l" element={<F2L />} />
            <Route path="/oll" element={<OLL />} />
            <Route path="/pll" element={<PLL />} />
            <Route path="/quiz" element={<Quiz />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </DarkModeProvider>
  );
}

export default App;
