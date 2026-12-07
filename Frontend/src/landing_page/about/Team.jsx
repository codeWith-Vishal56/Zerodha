function Team() {
  return (
    <div className="container">
      <div className="row p-5 text-center">
        <h2>People</h2>
      </div>
      <div className="row mt-5 p-5 text-center justify-content-center">
        <div className="col-2"></div>
        <div className="col-4">
          <img
            src="/media/images/nithinKamath.jpg"
            alt="nithinKamath"
            style={{ borderRadius: "100%" }}
            width={"295"}
          />
          <h5 >Nithin Kamath</h5>
          <h6 className="text-muted">Founder, CEO</h6>
        </div>
        <div className="col-4">
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on <a href="#"> Homepage </a> / <a href="#"> TradingQnA </a>{" "}
            / <a href="#"> Twitter </a>
          </p>
        </div>
        <div className="col-2"></div>
      </div>
    </div>
  );
}

export default Team;
