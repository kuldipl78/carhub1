import React from "react";
import "./contactus.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/footer";

const Contact = () => {
  return (
    <>
    <Navbar />
    
    <div className="contact">
      <h2>Contact Us</h2>
      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message"></textarea>
        <button type="submit" className="btn">Send</button>
      </form>
    </div>
    <Footer/>
    </>
  );
};

export default Contact;
