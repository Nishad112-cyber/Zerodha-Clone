import React from 'react';
import { Link } from 'react-router-dom';

function Pricing() {
    return (  
   <div className='container my-5'>
    <div className='row'>
        <div className='col-12 col-md-4 mb-4 mb-md-0'>
          <h1 className='fs-3 mb-3'>Unbeatable pricing</h1>
          <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
          <Link className= 'mr-4' to="">See pricing <i class="fa-solid fa-right-long"></i></Link>
        </div>
        <div className='d-none d-md-block col-md-2'></div>
        <div className='col-12 col-md-6'>
            <div className='row text-center'>
                <div className='col-12 col-sm-6 p-3 border mb-3 mb-sm-0'>
                    <h5> <i class="fa-solid fa-indian-rupee-sign"></i> 0</h5>
                    <p>Free equity delivery and direct mutual funds</p>
                </div>
                <div className='col-12 col-sm-6 p-3 border'>
                    <h5> <i class="fa-solid fa-indian-rupee-sign"></i>20</h5>
                    <p>Intraday & fno</p>
                </div>
               
            </div>
        </div>

    </div>

   </div>
    );
}

export default Pricing;