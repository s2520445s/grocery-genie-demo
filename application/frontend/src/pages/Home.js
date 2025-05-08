import { Link } from 'react-router-dom';
import GroceryGenieMap from '../assets/GroceryGenieMap.png'; // Replace with actual image name
import '../css/Home.css';

function Home() {
  return (
    <div className="container mt-5">
      <h1>Welcome to GroceryGenie 🛒</h1>
      <p>Get smart reminders based on your current location — we’ll notify you when you’re near a store that has items from your grocery list.</p>
      <hr />
      <div className="row align-items-center mt-4">
        <div className="col-md-6">
          <img
            src={GroceryGenieMap}
            alt="Grocery illustration"
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-6 text-center mt-4 mt-md-0">
          <h4>Ready to get started?</h4>
          <Link to="/address" className="btn custom-btn-green btn-lg mb-3 w-75 mt-3">
            Get Started
          </Link>
          <br />
          <Link to="/login" className="btn custom-btn-white btn-lg w-75">
            I already have an account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
