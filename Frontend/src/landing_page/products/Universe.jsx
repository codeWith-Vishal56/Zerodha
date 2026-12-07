function Universe() {
  return (
    <div className="container">
      <div className="row mt-5 mb-5 p-5 text-center">
        <h2>The Zerodha Universe</h2>
        <p className="text-muted mb-5">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
        <div className="col-4 text-muted fs-6 mb-5">
          <img src="media/images/zerodhaFundhouse.png" height={"52px"} alt="" />
          <p>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-4 text-muted fs-6 mb-5">
          <img src="media/images/sensibullLogo.svg" height={"52px"} alt="" />
          <p>
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>
        <div className="col-4 text-muted fs-6 mb-5">
          <img src="media/images/tijori.svg" height={"52px"} alt="" />
          <p>
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>
        <div className="col-4 text-muted fs-6">
          <img src="media/images/streakLogo.png" height={"52px"} alt="" />
          <p>
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>
        <div className="col-4 text-muted fs-6">
          <img src="media/images/smallcaseLogo.png" height={"52px"} alt="" />
          <p>
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>
        <div className="col-4 text-muted fs-6">
          <img src="media/images/dittoLogo.png" height={"52px"} alt="" />
          <p>
            Personalized advice on life and health insurance. No spam and no
            mis-selling.
          </p>
        </div>

         <button className="btn btn-primary fs-4 mt-5" style={{margin:"auto",width:"20%"}}>Sign up for free</button>
        
      </div>
    </div>
  );
}

export default Universe;
