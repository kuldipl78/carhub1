import React, { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import './index.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [useOtp, setUseOtp] = useState(true);
  const [message, setMessage] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if ((useOtp && !phone) || (!useOtp && !email)) {
      setMessage('Please fill the required fields');
      return;
    }

    try {
      const res = await fetch('http://localhost:8000/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email || undefined,
          phone_number: phone || undefined,
          otp: otp || undefined,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(`Login successful! OTP: ${data.otp}`);
        setIsLoggedIn(true);
      } else {
        setMessage(data || 'Invalid credentials');
      }
    } catch (err) {
      setMessage(`Something went wrong: ${err.message}`);
    }
  };

  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Login</h2>
        

        <form onSubmit={handleSubmit} className="login-form">
          {useOtp ? (
            <>
              <label>Mobile Number</label>
              <input
                type="text"
                placeholder="Enter Mobile Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <label>Enter OTP</label>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </>
          ) : (
            <>
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label>Enter OTP</label>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </>
          )}

          <button type="submit" className="login-button">
            Login
          </button>

          {message && <p className="error-message">{message}</p>}
        </form>

        <p className="switch-login">
          {useOtp ? (
            <>
              Prefer email login?{' '}
              <span onClick={() => setUseOtp(false)} className="login-link">
                Use Email
              </span>
            </>
          ) : (
            <>
              Prefer OTP login?{' '}
              <span onClick={() => setUseOtp(true)} className="login-link">
                Use Mobile OTP
              </span>
            </>
          )}
        </p>

        <div className="google-login">
          <button className="google-button">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
              alt="Google"
              className="google-logo"
            />
            Continue with Google
          </button>
        </div>

        <div className="signup-redirect">
          If not registered, please{' '}
          <Link to="/signup">
            <button className="signup-button">Sign Up</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
