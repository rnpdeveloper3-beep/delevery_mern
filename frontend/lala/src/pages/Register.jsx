import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./login.css";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    gender: "",
    email: "",
    phone: "",
    lat: "",
    lng: "",
    password:"",
    
  });

  const [avatar, setAvatar] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Location is not supported by this device");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((prev) => ({
          ...prev,
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        }));
      },
      () => {
        setError("Please allow location permission");
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      }
    );
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAvatarChange = (e) => {
    setAvatar(e.target.files?.[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.lat || !form.lng) {
      setError("Location is required");
      return;
    }

    const payload = new FormData();

    payload.append("name", form.name);
    payload.append("gender", form.gender);
    payload.append("email", form.email);
    payload.append("phone", form.phone);
    payload.append("lat", form.lat);
    payload.append("lng", form.lng);
    payload.append("password", form.password);

    if (avatar) {
      payload.append("avatar", avatar);
    }

    try {
      setLoading(true);

      const res = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/v1/users/register`,
        payload
      );

      console.log("Registered user:", res.data);
      alert("User registered successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <h1>Register</h1>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Gender</label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select gender</option>
            <option value="m">Male</option>
            <option value="f">Female</option>
            <option value="other">Other</option>
          </select>

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            value={form.phone}
            onChange={handleChange}
            required
          />
            <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <label>Avatar Optional</label>
          <input type="file" accept="image/*" onChange={handleAvatarChange} />

          <input type="hidden" name="lat" value={form.lat} />
          <input type="hidden" name="lng" value={form.lng} />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button className="login-btn" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="switch-text">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;