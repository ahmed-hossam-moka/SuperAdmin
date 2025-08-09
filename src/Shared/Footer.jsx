import React from 'react'
import "../Modules/Client/Home/Home.css"
function Footer() {
    return (
        <div>
            <footer className="footer">
  <div className="footer-container">
   <div className="footer-column">
    <h3>Get In Touch</h3>
    <p><i className="fa-solid fa-envelope"></i> help@EliteCare.com</p>
    <p><i className="fa-solid fa-phone"></i> +122 3343 3434</p>
    <p><i className="fa-solid fa-location-dot"></i> 123, Main Road, New City, my counter 95701</p>
   </div>

   <div className="footer-column">
    <h3>Quick Links</h3>
    <ul>
     <li>About us</li>
     <li>Blog</li>
     <li>Contact us</li>
     <li>FAQ</li>
     <li>Insurance</li>
    </ul>
   </div>

   <div className="footer-column">
    <h3>Our Services</h3>
    <ul>
     <li>Work Injuries</li>
     <li>Sport Injuries</li>
     <li>Cold laser Therapy</li>
     <li>Message Therapy</li>
     <li>Physiotherapy</li>
    </ul>
   </div>

   <div className="footer-column">
    <h3>Enquiry Forms</h3>
    <form className="footer-form">
     <input type="text" placeholder="Name" required/>
     <input type="text" placeholder="Phone" required/>
     <textarea type="text" placeholder="Message" required></textarea>
     <button>SUBMIT</button>
    </form>
   </div>
   <div className="footer-social">
    Copyrigh @ 2025
   </div>
  </div>
</footer>
        </div>
    )
}

export default Footer
