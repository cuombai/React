import { useState } from "react";
import { Link } from "react-router-dom";
import googlePic from './assets/google-svg.svg'; // Adjust the path as necessary

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    // Add validation or API call here
    console.log("Signing up with:", formData);
  };

  return (
    <form className="signup-form" onSubmit={handleSignup}>
      <h2>Create Your Account</h2>

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={formData.fullName}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="username"
        placeholder="Username"
        value={formData.username}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />

      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={formData.confirmPassword}
        onChange={handleChange}
        required
      />

      <button type="submit" className="signup-btn">Sign Up</button>

      <div className="google-signup">
        <button type="button" className="google-btn">
           <img src={googlePic} alt="Google" />
          Sign Up with Google
        </button>
      </div>

      <p>Already have an account? <Link to="/login">Login</Link></p>
    </form>
  );
};

export default Signup;
