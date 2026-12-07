function Hero() {
  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <img src="media/images/homeHero.png" alt="Home Hero" />
        <h2 className="mt-5">Invest in everything</h2>
        <p className="fs-5 mb-5">
          Online platform to invest in stocks, IPOs, derivatives, mutual funds,
          ETFs, bonds, and more.
        </p>
        <button className="btn btn-primary fs-4" style={{margin:"auto",width:"20%"}}>Sign up for free</button>
        
      </div>
    </div>
  );
}

export default Hero;
