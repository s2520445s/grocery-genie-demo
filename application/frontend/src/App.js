// import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import FeaturesPage from './pages/FeaturesPage';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} /> 
          <Route path="/features" element={<FeaturesPage />} />
        </Routes>
        </Router>
      </header>
    </div>
  );
}

export default App;
