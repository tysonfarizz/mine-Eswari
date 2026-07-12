import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Navigation from './components/Navigation';
import FloatingHearts from './components/FloatingHearts';
import FloatingPetals from './components/FloatingPetals';
import YouTubePlayer from './components/YouTubePlayer';
import LoadingScreen from './components/LoadingScreen';
import Footer from './components/Footer';
import Home from './pages/Home';
import CreateMemory from './pages/CreateMemory';
import Timeline from './pages/Timeline';
import Calendar from './pages/Calendar';
import MemoryDetails from './pages/MemoryDetails';
import Journey from './pages/Journey';
import Gallery from './pages/Gallery';

function AppShell() {
  const { settings } = useApp();

  return (
    <>
      <LoadingScreen />
      <div
        className={`min-h-screen transition-colors duration-700 ${settings.darkMode ? 'dark dark-bg' : 'light-bg'}`}
      >
        <FloatingHearts />
        <FloatingPetals />
        <Navigation />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<CreateMemory />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/memory/:id" element={<MemoryDetails />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </main>

        <Footer />
        <YouTubePlayer />
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </Router>
  );
}

export default App;