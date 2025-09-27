import React from 'react'
import "../styles/contact.css";

export default function ContactUs() {
  return (
    <>
      {/* Hero Section */}
      <section className="contact-hero text-center text-white d-flex align-items-center">
        <div className="container">
          <h1 className="display-4 fw-bold">Contact Us</h1>
          <p className="lead">We’d love to hear from you. Get in touch with us!</p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            
            {/* Form */}
            <div className="col-md-7 mb-4">
              <div className="card shadow border-0">
                <div className="card-body p-4">
                  <h3 className="fw-bold mb-3">Send Us a Message</h3>
                  <form>
                    <div className="mb-3">
                      <label className="form-label">Name</label>
                      <input type="text" className="form-control" placeholder="Enter your name" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input type="email" className="form-control" placeholder="Enter your email" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Message</label>
                      <textarea rows="4" className="form-control" placeholder="Write your message"></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary w-100">Submit</button>
                  </form>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="col-md-5">
              <div className="card shadow border-0 mb-3 p-3">
                <h5 className="fw-bold">📍 Address</h5>
                <p className="text-muted">123 Fashion Street, Mumbai, India</p>
              </div>
              <div className="card shadow border-0 mb-3 p-3">
                <h5 className="fw-bold">📧 Email</h5>
                <p className="text-muted">info@thesouledstore.com</p>
              </div>
              <div className="card shadow border-0 p-3">
                <h5 className="fw-bold">📞 Phone</h5>
                <p className="text-muted">+91 98908 12345</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
    </>
  )
}
