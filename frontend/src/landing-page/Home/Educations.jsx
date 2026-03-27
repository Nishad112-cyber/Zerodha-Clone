import React from 'react';
import { Link } from 'react-router-dom';
import educationImg from '../../images/education.svg';

function Education() {
    return (
      <div className='container mt-5'>
    <div className='row'>
        <div className='col-md-4'>
          <img src={educationImg} 
          className="img-fluid"
          alt="education" />
        </div>
        <div className='col-md-2'></div>
        <div className='col-md-6'>
            
                    <h1 className='fs-4'>Free and open market education</h1>
               
                   <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                   
                   <Link className= 'mr-4' to="">Varsity  <i class="fa-solid fa-right-long"></i></Link>

                 <p> TradingQ&A, the most active trading and investment community in India for all your market related queries.</p> 

                 <Link className= 'mr-4' to=""> 
          TradingQ&A<i className="fa-solid fa-right-long"></i></Link>
        </div>

    </div>

   </div>
      );
}

export default Education;