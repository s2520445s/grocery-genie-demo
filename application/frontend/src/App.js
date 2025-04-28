// import './App.css';
//import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from "./components/Navbar";
//import Home from "./pages/Home";
import AboutUS from "./pages/AboutUs";
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import FeaturesPage from './pages/FeaturesPage';
import AddressPage from './pages/AddressPage';
import ListPage from './pages/ListPage';
import ContactPage from './pages/Contact';
import DashBoard from './pages/DashBoard';


//<Route path="/" element={<Home />} />

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Router>
        <Navbar />
        <Routes>

          <Route path="/" element={<Navigate to="/dashboard" />} />

          <Route path="/login" element={<SignInPage />} />
          <Route path="/signup" element={<SignUpPage />} /> 
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/address" element={<AddressPage />} />
          <Route path="/aboutus" element={<AboutUS />} />
          <Route path="/list" element={<ListPage />} />
          <Route path="/dashboard" element={<DashBoard/>}/>
          <Route path="/contact" element={<ContactPage />}/>
        </Routes>
        </Router>
      </header>
    </div>
  );
}

export default App;
