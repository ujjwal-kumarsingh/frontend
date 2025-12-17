import React from "react";
import "./Contact.css";

export default function Contact() {

  const openRazorpay = (e) => {
    e.preventDefault();

    const options = {
      "key": "YOUR_KEY_ID",  
      "amount": "49900",
      "currency": "INR",
      "name": "Graphic Trades Pvt Ltd",
      "description": "Payment for Project",
      "image": "https://yourdomain.com/logo.png",
      
      "handler": function (response) {
        alert("Payment Successful: " + response.razorpay_payment_id);
      },

      "prefill": {
        "name": "UJJWAL SINGH",
        "email": "ujjawal.ksingh123@gmail.com",
        "contact": "7260843669"
      },

      "theme": { "color": "#0072ff" },

      "method": {
        "upi": true,
        "netbanking": true,
        "card": true,
        "wallet": true
      }
    };

    const rzp1 = new window.Razorpay(options);
    rzp1.open();
  };


  return (
    <>
      {/* Contact + Form */}
      <div className="container-fluid contact bg-light py-5">
        <div className="container py-5">
          <div className="row g-5 mb-5">

            {/* Form Section */}
            <div className="col-lg-6 fadeInLeft">
              <div className="text-center mx-auto pb-5" style={{maxWidth:"800px"}}>
                <p className="text-uppercase text-secondary fs-5 mb-0">Let’s Connect</p>
                <h2 className="display-4 text-capitalize mb-3">Send Your Message</h2>
              </div>

              <form>
                <div className="row g-3">
                  <div className="col-lg-12 col-xl-6">
                    <div className="form-floating border border-secondary">
                      <input type="text" className="form-control" placeholder="Your Name"/>
                      <label>Your Name</label>
                    </div>
                  </div>

                  <div className="col-lg-12 col-xl-6">
                    <div className="form-floating border border-secondary">
                      <input type="email" className="form-control" placeholder="Your Email"/>
                      <label>Your Email</label>
                    </div>
                  </div>

                  <div className="col-lg-12 col-xl-6">
                    <div className="form-floating border border-secondary">
                      <input type="text" className="form-control" placeholder="Phone"/>
                      <label>Your Phone</label>
                    </div>
                  </div>

                  <div className="col-lg-12 col-xl-6">
                    <div className="form-floating border border-secondary">
                      <input type="text" className="form-control" placeholder="Project"/>
                      <label>Your Project</label>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-floating border border-secondary">
                      <input type="text" className="form-control" placeholder="Subject"/>
                      <label>Subject</label>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-floating border border-secondary">
                      <textarea className="form-control" style={{height:"160px"}} placeholder="Message"/>
                      <label>Message</label>
                    </div>
                  </div>

                  <div className="col-12">
                    <button className="btn btn-primary w-100 py-3">Send Message</button>
                  </div>
                </div>
              </form>
            </div>

            {/* Map */}
            <div className="col-lg-6 fadeInRight">
              <iframe 
                style={{height:"500px",width:"100%",border:0}} 
                loading="lazy" allowFullScreen 
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.601633943327!2d85.1164406!3d25.6104209!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5823518ecb73%3A0xde12a677a847cb63!2sGraphic%20Trades%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1695800000000!5m2!1sen!2sin">
              </iframe>
            </div>
          </div>

          {/* Address / Mail / Phone */}
          <div className="row g-5">
            <div className="col-xl-4"><div className="d-inline-flex bg-white w-100 border border-secondary p-4">
              <i className="fas fa-map-marker-alt fa-2x text-secondary me-4"></i>
              <div><h4>Address</h4><p className="mb-0">C-15 B, S. K. Puri, Basawan Park Lane,<br/>Boring Road, Patna-1</p></div>
            </div></div>

            <div className="col-xl-4"><div className="d-inline-flex bg-white w-100 border border-secondary p-4">
              <i className="fas fa-envelope fa-2x text-secondary me-4"></i>
              <div><h4>Mail Us</h4><p className="mb-0">admin@gtplindia.com</p></div>
            </div></div>

            <div className="col-xl-4"><div className="d-inline-flex bg-white w-100 border border-secondary p-4">
              <i className="fa fa-phone-alt fa-2x text-secondary me-4"></i>
              <div><h4>Telephone</h4><p className="mb-0">1800 8914 115</p></div>
            </div></div>
          </div>
        </div>
      </div>


      {/* -------- Payment UI Section -------- */}
      <section className="payment-3d-ui">
        <div className="container">
          <div className="payment-card">
            <h2>Choose Payment Method</h2>
            <form>
              <input type="text" placeholder="Your Name" required/>
              <input type="email" placeholder="Email Address" required/>
              <input type="text" placeholder="Amount (₹)" required/>

              <div className="upi-options">
                <label><input type="radio" name="method"/><img src="img/phone pay.png" alt="PhonePe"/></label>
                <label><input type="radio" name="method"/><img src="img/google pay.png" alt="Google Pay"/></label>
                <label><input type="radio" name="method"/><img src="img/paytm.jpg" alt="Paytm"/></label>
              </div>

              <button onClick={openRazorpay}>Proceed to Pay</button>
            </form>
          </div>
        </div>
      </section>

      {/* Razorpay Script */}
      <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
    </>
  );
}
