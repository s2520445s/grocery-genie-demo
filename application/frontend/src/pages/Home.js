import { Link } from 'react-router-dom';
import GroceryGenieMap from '../assets/GroceryGenieMap.png'; // Replace with actual image name
import { useTranslation } from 'react-i18next';
import '../css/Home.css';

function Home() {
  const {t} = useTranslation();
  return (
    <div className="container mt-5">
      <h1>{t('HomePage.welcome')}</h1>
      <p>{t('HomePage.description')}</p>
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
          <h4>{t('HomePage.ready')}</h4>
          <Link to="/address" className="btn custom-btn-green btn-lg mb-3 w-75 mt-3">
            {t('HomePage.getStarted')}
          </Link>
          <br />
          <Link to="/login" className="btn custom-btn-white btn-lg w-75">
            {t('HomePage.alreadyAccount')}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
