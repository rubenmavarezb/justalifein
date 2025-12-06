import { HashRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { RequestPrint } from './pages/RequestPrint';
import { ThemeProvider } from './ThemeContext';

export default function JustALifeInWebsite() {
  return (
    <ThemeProvider>
      <HashRouter>
        <div className="font-sans antialiased selection:bg-primary selection:text-primary-foreground bg-background text-foreground min-h-screen transition-colors duration-300">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/request-print" element={<RequestPrint />} />
          </Routes>
        </div>
      </HashRouter>
    </ThemeProvider>
  );
}
