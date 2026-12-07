function Stats() {
  return (
    <div className="container mt-5 p-5 mb-5">
      <div className="row">
        <div className="col">
          <h2 className="mb-5">Trust with confidence</h2>

          <h3> Customer-first always</h3>
          <p className="text-muted mb-4">
            That's why 1.8+ crore customers trust Zerodha with ~ ₹9 lakh crores
            of equity investments, making brus India’s largest broker;
            contributing to 15% of daily retail exchange volumes in India
          </p>

          <h3> No spam or gimmicks</h3>
          <p className="text-muted mb-4">
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like. Our
            philosophies.
          </p>

          <h3> The Zerodha universe</h3>
          <p className="text-muted mb-4">
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>

          <h3> Do better with money</h3>
          <p className="text-muted mb-4">
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>
        <div className="col text-center">
          <img
            src="media/images/ecosystem.png"
            alt="ecosystem"
            className="w-100 "
          />
          <a href="" className="mx-3" style={{ textDecoration: "none" }}>
            Explore our products{" "}
            <i className="fa-solid fa-arrow-right-long"></i>
          </a>
          <a href="" style={{ textDecoration: "none" }}>
            Try Kite demo <i className="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Stats;
