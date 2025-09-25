import React, { useState } from "react";
import "./App.css"; // your styles
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function App() {
  const [activeForm, setActiveForm] = useState(null);

  // Toggle forms
  const openForm = (id) => {
    setActiveForm(id);
  };

  return (
    <div className="App">
      {/* Header */}
      <header>
        <div className="navigation">
          <input type="checkbox" id="check" />
          <label htmlFor="check" className="check_btn">
            <i className="fas fa-bars"></i>
          </label>
          <label className="logo">SOIL FARMING AGENT</label>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#admin-section">Admin</a></li>
            <li><a href="#user-section">User</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </header>

      {/* ================= ADMIN MODULE ================= */}
      <section id="admin-section" className="module">
        <h2>Admin Panel</h2>
        <div className="admin-box">
          <button className="btn" onClick={() => openForm("admin-login")}>Admin Login</button>
          <button className="btn" onClick={() => openForm("soil-form")}>Post Soil Details</button>
          <button className="btn" onClick={() => openForm("distributor-form")}>Post Distributor Details</button>
        </div>

        {/* Admin Login */}
        {activeForm === "admin-login" && (
          <div className="form-box">
            <h3>Admin Login</h3>
            <form>
              <input type="text" placeholder="Admin Username" required />
              <input type="password" placeholder="Password" required />
              <button type="submit" className="btn">Login</button>
            </form>
          </div>
        )}

        {/* Post Soil Details */}
        {activeForm === "soil-form" && (
          <div className="form-box">
            <h3>Post Soil Details</h3>
            <form>
              <input type="text" placeholder="Soil Type" required />
              <textarea placeholder="Soil Description" required></textarea>
              <button type="submit" className="btn">Submit</button>
            </form>
          </div>
        )}

        {/* Post Distributor Details */}
        {activeForm === "distributor-form" && (
          <div className="form-box">
            <h3>Post Distributor Details</h3>
            <form>
              <input type="text" placeholder="Distributor Name" required />
              <input type="text" placeholder="Location" required />
              <input type="text" placeholder="Contact Info" required />
              <button type="submit" className="btn">Submit</button>
            </form>
          </div>
        )}
      </section>

      {/* ================= USER MODULE ================= */}
      <section id="user-section" className="module">
        <h2>User Panel</h2>
        <div className="user-box">
          <button className="btn" onClick={() => openForm("user-register")}>Register</button>
          <button className="btn" onClick={() => openForm("user-login")}>Login</button>
          <button className="btn" onClick={() => openForm("view-soil")}>View Soil Details</button>
          <button className="btn" onClick={() => openForm("view-distributor")}>View Distributor Details</button>
        </div>

        {/* User Register */}
        {activeForm === "user-register" && (
          <div className="form-box">
            <h3>User Registration</h3>
            <form>
              <input type="text" placeholder="Username" required />
              <input type="email" placeholder="Email" required />
              <input type="password" placeholder="Password" required />
              <button type="submit" className="btn">Register</button>
            </form>
          </div>
        )}

        {/* User Login */}
        {activeForm === "user-login" && (
          <div className="form-box">
            <h3>User Login</h3>
            <form>
              <input type="email" placeholder="Email" required />
              <input type="password" placeholder="Password" required />
              <button type="submit" className="btn">Login</button>
            </form>
          </div>
        )}

        {/* View Soil Details */}
        {activeForm === "view-soil" && (
          <div className="form-box">
            <h3>Available Soil Details</h3>
            <ul>
              <li><b>Clay Soil:</b> Good for rice cultivation.</li>
              <li><b>Sandy Soil:</b> Suitable for groundnuts.</li>
              <li><b>Loamy Soil:</b> Best for vegetables.</li>
            </ul>
          </div>
        )}

        {/* View Distributor Details */}
        {activeForm === "view-distributor" && (
          <div className="form-box">
            <h3>Distributors</h3>
            <ul>
              <li>AgriWorld Pvt Ltd - Delhi - +91 9876543210</li>
              <li>SoilCare Distributors - Mumbai - +91 8765432109</li>
            </ul>
          </div>
        )}
      </section>

      {/* ================= FOOTER ================= */}
      <div className="footer" id="contact">
        <footer>
          <div className="footer-content">
            <p>&copy;2025 Soil Farming Agent. All rights reserved.</p>
            <div className="social-icons">
               <a href="#"><FaFacebook /></a>
               <a href="#"><FaTwitter /></a>
               <a href="#"><FaInstagram /></a>
               <a href="#"><FaLinkedin /></a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}



