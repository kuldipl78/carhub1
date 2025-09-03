import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Public Pages
import Home from "./components/Home/home";
import Services from "./components/Services/service";
import Reviews from "./components/Reviews/review";
import ContactUs from "./components/ContactUs/contactus";
import BookService from "./components/BookService/bookservice";
import Login from "./components/Login";
import Signup from "./components/SignUp";

// Dashboard Layout & Pages
import Layout from "./components/Layout/Layout"; // Dashboard layout
import Dashboard from "./pages/Dashboard";
import Bookings from "./pages/Bookings";
import SellCar from "./pages/SellCar";
import Settings from "./pages/Settings";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* ✅ Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Services />} />
        <Route path="/review" element={<Reviews />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/bookservice" element={<BookService />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ✅ Dashboard Routes */}
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="sell-car" element={<SellCar />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* ✅ Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
