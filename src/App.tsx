import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import NovelReader from './pages/NovelReader';
import NovelDetails from './pages/NovelDetails';

function App() {
  useEffect(() => {
    // Enforce dark mode for the manga/novel aesthetic
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-brand-dark text-slate-100 font-sans antialiased">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/novel/:novelId" element={<NovelDetails />} />
          <Route path="/novel/:novelId/chapter/:chapterId" element={<NovelReader />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
