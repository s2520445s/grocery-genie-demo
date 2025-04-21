import { Link } from 'react-router-dom';

export default function FeaturesPage() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Why GroceryGenie?</h1>
        <p className="fs-5 text-muted">Making your grocery trips smarter, faster, and stress-free 🛍️</p>
      </div>

      <div className="row g-4">
        {[
          {
            icon: "📍",
            title: "Location-Based Reminders",
            desc: "Never forget again — get notified when you're near a store that sells items on your list."
          },
          {
            icon: "🧠",
            title: "Smart List Generator",
            desc: "AI-powered suggestions based on your history, habits, and even recipes you browse."
          },
          {
            icon: "👨‍👩‍👧‍👦",
            title: "Shared Lists",
            desc: "Coordinate with roommates, family, or friends with live-updated shared shopping lists."
          },
          {
            icon: "🛒",
            title: "Store Comparisons",
            desc: "Compare prices at nearby stores to find the best deals on your shopping list items."
          },
          {
            icon: "🔔",
            title: "Smart Notifications",
            desc: "Receive timely reminders that adapt to your schedule and location patterns."
          },
          {
            icon: "🎯",
            title: "Event-Based Planning",
            desc: "Create lists for special occasions with automatic reminders as the date approaches."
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
        <h5>Ready to try it out?</h5>
        <Link to="/signup" className="btn btn-success btn-lg m-2">Create an Account</Link>
        <Link to="/" className="btn btn-outline-secondary btn-lg m-2">Back to Home</Link>
      </div>
    </div>
  );
}
