function Education() {
  return (
    <div className="container mt-5">
      <div className="row p-5" >
        <div className="col">
          <img src="media/images/education.svg" alt="education" />
        </div>
        <div className="col mt-5">
          <h3 className="mb-3">Free and open market education</h3>
          <p className="text-muted">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.{" "}
          </p>
          <a href="" className="mb-3" style={{ textDecoration: "none" }}>
            Varsity <i className="fa-solid fa-arrow-right-long"></i>{" "}
          </a>

          <p className="mt-3 text-muted">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries
          </p>
          <a href=""  style={{ textDecoration: "none" }}>
            TradingQ&A  <i className="fa-solid fa-arrow-right-long"></i>{" "}
          </a>

        </div>
      </div>
    </div>
  );
}

export default Education;
