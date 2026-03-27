import React from "react";

import zerodhaFundhouseImg from "../../images/zerodhaFundhouse.png";
import sensibullImg from "../../images/sensibullLogo.svg";
import tijoriImg from "../../images/tijori.svg";
import streakImg from "../../images/streakLogo.png";
import smallcaseImg from "../../images/smallcaseLogo.png";
import dittoImg from "../../images/dittoLogo.png";

function Universe(){
    return(
        <div className="container">
            <div className="row text-center">
           <h1 className="fs-3">The Zerodha Universe</h1>
           <p>Extend your trading and investment experience even further with our partner platforms</p>
        
            <div className="col-lg-4 col-md-6 col-12 mb-5">
                <img src={zerodhaFundhouseImg} alt="" className="img-fluid mb-3" style={{maxWidth:"150px"}} />
                <p className="text-muted mt-3">Our asset management venture
                 that is creating simple and transparent index
                 funds to help you save for your goals.</p>
            </div>
              
              <div className="col-lg-4 col-md-6 col-12 mb-5">
                    <img src={sensibullImg} alt="" className="img-fluid mb-3" style={{maxWidth:"150px"}} />
            <p className="text-muted mt-3">Options trading platform that lets you
              create strategies, analyze positions, and examine
              data points like open interest, FII/DII, and more.
              </p>
            </div>

            <div className="col-lg-4 col-md-6 col-12 mb-5">
            <img src={tijoriImg} alt="" className="img-fluid mb-3" style={{maxWidth:"150px"}} />
            <p className="text-muted mt-2">Investment research platform
               that offers detailed insights on stocks,
               sectors, supply chains, and more.
               </p>
            </div>
               
                <div className="col-lg-4 col-md-6 col-12 mb-5">
                <img src={streakImg} alt="" className="img-fluid mb-3" style={{maxWidth:"150px"}} />
                <p className="text-muted mt-3">Systematic trading platform
                 that allows you to create and backtest
                 strategies without coding.</p>
            </div>
              
              <div className="col-lg-4 col-md-6 col-12 mb-5">
                    <img src={smallcaseImg} alt="" className="img-fluid mb-3" style={{maxWidth:"150px"}} />
            <p className="text-muted mt-3">Thematic investing platform
               that helps you invest in diversified
                baskets of stocks on ETFs.
              </p>
            </div>

            <div className="col-lg-4 col-md-6 col-12 mb-5">
            <img src={dittoImg} alt="" className="img-fluid mb-3" style={{maxWidth:"150px"}} />
            <p className="text-muted mt-2">Personalized advice on life
             and health insurance. No spam
             and no mis-selling.
               </p>
            </div>

              <div className="text-center">
              <button className="btn btn-primary fs-5 mt-5 px-4 py-2">
               Sign up for free
               </button>
                  </div>

            </div>
        </div>
    );
}

export default Universe;