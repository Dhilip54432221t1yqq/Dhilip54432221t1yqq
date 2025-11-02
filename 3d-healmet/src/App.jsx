import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import ShowroomDisplay from './components/Showroom/ShowroomDisplay';
import HelmetManager from './components/CRUD/HelmetManager';
import { initializeSampleData } from './services/storageService';
import './App.css';

// Initialize sample data on app load (async)
initializeSampleData().catch(console.error);

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<ShowroomDisplay />} />
            <Route path="/helmets" element={<HelmetManager />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

