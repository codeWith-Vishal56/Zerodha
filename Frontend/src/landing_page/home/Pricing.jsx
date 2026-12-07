function Pricing() {
  return (
    <div className="container mt-5 p-5">
      <div className="row">
        <div className="col-5">
          <h2 className="mb-4">Unbeatable pricing</h2>
          <p>
            We pioneered the concept of discount broking <br />
            and price transparency
            in India. Flat fees and no hidden charges.{" "}
          </p>
          <a href="" style={{textDecoration:"none"}}>See pricing <i className="fa-solid fa-arrow-right-long"></i></a>
        </div>
        <div className="col-2"></div>
        <div className="col-5">
            <div className="row text-center">
                <div className="col p-3 border">
                    <h2>&#8377;0</h2>
                    <p>Free equity delivery <br /> and  direct mutual fund</p>
                </div>
                <div className="col p-3 border">
                    <h2>&#8377;20</h2>
                    <p>Intraday and F&O</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
