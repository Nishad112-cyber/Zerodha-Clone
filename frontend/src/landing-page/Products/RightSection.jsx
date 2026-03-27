import React from "react";
function RightSection({
    imageURL,
    productName,
    productDescription,
    learnMore,
}){
    return(
      <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-6 col-md-12 p-5 mt-5 pt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div className="p-3 ">
              <a href={learnMore} className="ms-4">learnMore</a>
          </div>
        </div>
           <div className="col-lg-6 col-md-12 mb-5 text-center ">
          <img src={imageURL} alt="" className="img-fluid" />
        </div>
      </div>
    </div>
    );
}

export default RightSection;