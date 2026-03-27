import React from 'react';
import { Link } from 'react-router-dom';
import ecosystemImg from '../../images/ecosystem.png';

function Statats() {
    return (
      <div className='container py-5'>
         <div className='row align-items-center'>
          <div className='col-12 col-md-6 mb-4 mb-md-0'>
            <h3>Trust with confidence</h3>
            <h5>Customer-first always</h5>
           
                <p>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
           
                <h5>No spam or gimmicks</h5>
                <p>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.<a>Our philosophies</a> .</p>
            
                <h5>The Zerodha universe</h5>
                <p>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
            
                <h5>Do better with money</h5>
                <p>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
            
          </div>
          <div className='col-12 col-md-6 text-center'>
           <img src={ecosystemImg} style={{width:"95%"}}  className='img-fluid mb-4' alt="ecosystem" />
            < div className=' d-flex flex-column flex-sm-row justify-content-center gap-3'>
               <a href="#" className='btn btn-outline-primary'>Explore our products <i className="fa-solid fa-right-long"></i></a>
                 <Link to="#" className='btn btn-primary'>Try Kite demo <i className="fa-solid fa-right-long"></i></Link>
      
            </div>
          </div>
         </div>
      </div>
      );
}

export default Statats;