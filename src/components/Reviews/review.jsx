import React from "react";
import "./review.css";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/footer";

const Reviews = () => {
  return (
    <>
    <Navbar />
    
    <div className="customers">
      <h2>Our Happy Customers</h2>
      <div className="reviews">
        <div className="review">"Great service, my car looks brand new!"</div>
        <div className="review">"Fast and professional staff."</div>
        <div className="review">"Highly recommend Car Wash Hub!"</div>
      </div>
    </div>
    <Footer/>
    </>
  );
};

export default Reviews;
