import React from "react";
import googlePlayImg from '../../images/googlePlayBadge.svg';
import appstoreImg from '../../images/appstoreBadge.svg';
function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row">
        <div className="col-lg-6 col-md-12 p-5 text-center">
          <img src={imageURL} alt="" className="img-fluid" />
        </div>
        <div className="col-lg-6 col-md-12 p-5 text-center">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div className="p-3">
              <a href={tryDemo}>try Demo</a>
              <a href={learnMore} className="ms-4">learnMore</a>
          </div>
          <div className="p-3 ">
               <a href={googlePlay}>
            <img src={googlePlayImg} alt="Google Play" className="img-fluid"/>
          </a>
          <a href={appStore} className="ms-4" >
           <img src={appstoreImg} alt="App Store" className="img-fluid" />
          </a>
          </div>
         
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
