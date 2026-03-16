import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { SidebarProvider } from './context/SidebarContext';
import MainLayout from './layouts/MainLayout';
import Footer from './layouts/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import WelcomePopup from './components/common/WelcomePopup';
import Home from './pages/Home';

function App() {
  return (
    <ThemeProvider>
      <SidebarProvider>
        <Router>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
          </MainLayout>
          <Footer />
          <ScrollToTop />
          <WelcomePopup />
        </Router>
      </SidebarProvider>
    </ThemeProvider>
  );
}

export default App;
