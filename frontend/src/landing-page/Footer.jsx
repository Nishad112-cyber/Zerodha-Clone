import React from 'react';
import logoImg from '../images/logo.svg';

function Footer() {
    return ( 
        <footer style={{ backgroundColor: "rgb(250, 250, 250)" }}>
        <div className='container-fluid py-5'>
         <div className='row g-4'>
           <div className='col-12 col-md-3 text-center text-md-start'>
            <img src={logoImg} alt="Logo" className='img-fluid mb-3' style={{width:"40%"}} />
            <p>
                 &copy; 2010 - 2026, Zerodha Broking Ltd.
                All rights reserved.
                </p>
           </div>
            <div className='col-12 col-md-3'>
                <p className='fw-bold'>Account</p>
                <a href='link'>Open demat account</a>
                <br></br>
                <a href='link'>Minor demat account</a>
                <br></br>
                <a href='link'>NRI demat account</a>
                <br></br>
                <a href='link'>Commodity</a>
                <br></br>
                <a href='link'>Dematerialisation</a>
                <br></br>
                <a href='link'>Fund transfer</a>
                <br></br>
                <a href='link'>MTF</a>
                <br></br>
                <a href='link'>Referral program</a>
            </div>
             <div className='col-12 col-md-3'>
                <p>Support</p>
                <a href='link'>Contact us</a>
                <br></br>
                <a href='link'>Support portal</a>
                <br></br>
                <a href='link'>How to file a complaint?</a>
                <br></br>
                <a href='link'>Status of your complaints</a>
                <br></br>
                <a href='link'>Bulletin</a>
                <br></br>
                <a href='link'>Circular</a>
                <br></br>
                <a href='link'>Z-Connect blog</a>
                <br></br>
                <a href='link'>Downloads</a>
             </div>
               <div className='col-12 col-md-3'>
              <p>Company</p>  
                <a href='link'>About</a>
                <br></br>
                <a href='link'>Philosophy</a>
                <br></br>
                <a href='link'>Press & media</a>
                <br></br>
                <a href='link'>Careers</a>
                <br></br>
                <a href='link'>Zerodha Cares (CSR)</a>
                <br></br>
                <a href='link'>Zerodha.tech</a>
                <br></br>
                <a href='link'>Open source</a>
               </div>
                
         </div>

          <div className="row mt-4">
          <div className="col-12">
         <div className="legal-text-container">
         <div className='legal-text'>
         <p>Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>

         <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances
         </p>

         <p>
            Smart Online Dispute Resolution | Grievances Redressal Mechanism
         </p>

         <p>
            Investments in securities market are subject to market risks; read all the related documents carefully before investing.
         </p>
        
         <p>
            Attention investors: 1 Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2 Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3 Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.
         </p>
         <p>
           "Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here. 
         </p>
         </div>
         </div>
        </div>
        </div>
        </div>
         </footer> 
    );
}

export default Footer;