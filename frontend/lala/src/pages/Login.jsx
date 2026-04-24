import { useState } from 'react';
import './login.css';
import { Link } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login:', { username, password });
  };
  console.log(username,password);

  return (
    <div className="login-wrapper">
      <div className="login-container">
        
        <h1>Login</h1>

        {/* Google Button */}
      <button className="google-btn">
  <img src="https://developers.google.com/identity/images/g-logo.png" />
  <span>Continue with Google</span>
</button>

        <div className="divider">OR</div>

        {/* Login Form */}
       <form onSubmit={handleSubmit}>


  <label>Email Address</label>
  <input
    type="email"
    placeholder="Enter your email"
    value={username}
    onChange={(e) => setUsername(e.target.value)}
  />

  <label>Password</label>
  <input
    type="password"
    placeholder="Enter your password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />


  <button type="submit" className="login-btn">
    Login
  </button>
  <p className="switch-text">
  New user? <Link to="/register">Create account</Link>
</p>

</form>

      </div>
    </div>
  );
};

export default Login;