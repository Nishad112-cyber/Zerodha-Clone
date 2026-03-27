import React from "react";
import pricingImg from '../../images/pricing0.svg';
import pricingEquityImg from '../../images/pricingEquity.svg';
import pricingMFImg from '../../images/pricingMF.svg';
function Hero(){
    return(
       <div className="container text-center mt-5">
          <h1 className="fs-3">Charges</h1>
          <p className="fs-5">List of all charges and taxes</p>

          <div className="row mt-5">
            <div className="col-lg-4 col-md-6 col-12 mb-5">
               <img src={pricingImg} alt="pricing" className="img-fluid mb-3"/>
                <h1 className="fs-3">Free equity delivery</h1>
                <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-5">
                <img src={pricingEquityImg} alt="pricing equity" className="img-fluid mb-3" />
                <h1 className="fs-3">Intraday and F&O trades</h1>
                <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
            </div>
            <div className="col-lg-4 col-md-6 col-12 mb-5">
                <img src={pricingMFImg} alt="pricing MF" 
                className="img-fluid mb-3"
                />
                <h1 className="fs-3">Free direct MF</h1>
                <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
            </div>
            
          </div>
       </div>
    );
}

export default Hero;