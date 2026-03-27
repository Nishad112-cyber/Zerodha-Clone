import React from "react";
import "../../index.css"
function Brockage(){
    return(
        <div className="container mt-5 " >
            <h3 className="text-center">Brokerage calculator</h3>
            <ul className="mt-4 px-lg-5 lh-lg  brokerage-list">

                <li><p className="fs-6">Call & Trade and RMS auto-squareoff: Additional charges of ₹50 + GST per order</p></li>
                <li><p>Digital contract notes will be sent via e-mail.</p></li>
                <li><p>Physical copies of contract notes, if required, shall be charged ₹20 per contract note. Courier charges apply.</p></li>
                <li><p>For NRI account (non-PIS), 0.5% or ₹100 per executed order for equity (whichever is lower).</p></li>
                <li><p>For NRI account (PIS), 0.5% or ₹200 per executed order for equity (whichever is lower)</p></li>
                <li><p>If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.</p></li>
            </ul>
        </div>
    )
}

export default Brockage;