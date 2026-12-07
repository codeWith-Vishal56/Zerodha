function Awards() {
  return (
    <div className="container mt-5 mb-5 p-5">
      <div className="row mt-5">
        <div className="col">
          <img src="media/images/largestBroker.svg" alt="award" />
        </div>
        <div className="col">
          <h1>Largest stock broker in india</h1>
          <p>
            2+ million Zerodha clients contributes to over 15% of all retail
            order voulme in inida by dailt by trading and investing in{" "}
          </p>
            <div className="row mt-4">
              <div className="col">
                <ul>
                <li><p>Future and options</p></li>
                <li><p>Commodity derivatives</p></li>
                <li><p>Currency derivatives</p></li>
                </ul>
              </div>
              <div className="col">
                <ul>
                <li><p>Stocks & IPOs</p></li>
                <li><p>Direct mutual funds</p></li>
                <li><p>Bonds and Govt. Securities</p></li>
                </ul>
              </div>
            </div>
            <img src="media/images/pressLogos.png" alt="press-logo" style={{width:"90%"}}/>
        </div>
      </div>
    </div>
  );
}

export default Awards;
