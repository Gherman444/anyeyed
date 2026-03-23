import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './ScrollToTop.jsx';
import AbuEyad from './abuayad.jsx';
import Process from './Process.jsx';
import Visionaries from './Visionaries.jsx';
import { LanguageProvider } from './LanguageContext.jsx';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen">
          <Routes>
            <Route path="/" element={<AbuEyad />} />
            <Route path="/process" element={<Process />} />
            <Route path="/visionaries" element={<Visionaries />} />
          </Routes>
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
