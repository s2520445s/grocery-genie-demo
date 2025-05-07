import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function FeaturesPage() {
  const {t} = useTranslation();
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">{t('FeaturesPage.title')}</h1>
        <p className="fs-5 text-muted">{t('FeaturesPage.description')}</p>
      </div>

      <div className="row g-4">
        {[
          {
            icon: "📍",
            title: t('FeaturesPage.locationReminder'),
            desc: t('FeaturesPage.locationReminderDescription')
          },
          {
            icon: "🧠",
            title: t('FeaturesPage.smartList'),
            desc: t('FeaturesPage.smartListDescription')
          },
          {
            icon: "👨‍👩‍👧‍👦",
            title: t('FeaturesPage.sharedList'),
            desc: t('FeaturesPage.sharedListDescription')
          },
          {
            icon: "🛒",
            title: t('FeaturesPage.storeCompare'),
            desc: t('FeaturesPage.storeCompareDescription')
          },
          {
            icon: "🔔",
            title: t('FeaturesPage.smartNotif'),
            desc: t('FeaturesPage.smartNotifDescription')
          },
          {
            icon: "🎯",
            title: t('FeaturesPage.eventPlanning'),
            desc: t('FeaturesPage.eventPlanningDescription')
          },
        ].map((feature, index) => (
          <div className="col-md-4" key={index}>
            <div className="card h-100 shadow-sm" style={{ minHeight: '180px' }}>
              <div className="card-body text-center d-flex flex-column justify-content-center">
                <h4 className="card-title">{feature.icon} {feature.title}</h4>
                <p className="card-text">{feature.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <h5>{t('FeaturesPage.ready')}</h5>
        <Link to="/signup" className="btn btn-success btn-lg m-2">{t('FeaturesPage.createAccount')}</Link>
        <Link to="/" className="btn btn-outline-secondary btn-lg m-2">{t('FeaturesPage.backHome')}</Link>
      </div>
    </div>
  );
}
