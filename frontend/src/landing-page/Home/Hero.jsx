import React from 'react';
import heroImg from '../../images/homeHero.png';

function Hero() {
    return ( 
        <div className='container p-5'>
            <div className='row justify-content-center text-cente'>
                 <div className='col-12 col-md-8'>
                <img src={heroImg} alt="Hero Image" className='img-fluid' />
                <h2 className='mt-5'>Invest in everything</h2>
                <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button className='btn btn-primary fs-5 mt-3 w-50 w-md-25'style={{width:"20%", margin:"0 auto"}}>Sign up for free
                </button>
                </div>
            </div>

        </div>
     );
}

export default Hero;