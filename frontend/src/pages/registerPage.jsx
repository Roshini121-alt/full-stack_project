import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/authContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

const backendURL = 'http://localhost:3000';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
    phoneNo: '',
    address: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const navigate = useNavigate();
  const { user } = useAuthContext();

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate('/');
  }, [user, navigate]);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: '' });
    }
  };

  // Validate the form
  const validateForm = () => {
    const { name, email, password, passwordConfirm } = formData;
    const errors = {};

    if (!name.trim()) errors.name = 'Name is required';

    if (!email) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) errors.email = 'Email is invalid';

    if (!password) errors.password = 'Password is required';
    else if (password.length < 6) errors.password = 'Password must be at least 6 characters';

    if (password !== passwordConfirm) errors.passwordConfirm = 'Passwords do not match';

    if (!formData.phoneNo) errors.phoneNo = 'Phone number is required';
    else if (!/^\d{10}$/.test(formData.phoneNo)) errors.phoneNo = 'Enter a valid 10-digit number';
    
    if (!formData.address.trim()) errors.address = 'Address is required';


    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      console.log("Sending data:", formData);
      const response = await axios.post(`${backendURL}/api/auth/register`, {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phoneNo: formData.phoneNo,
        address: formData.address,
      });

      if (response.status === 201) {
        toast.success('User registered successfully!');
        setFormData({
          name: '',
          email: '',
          password: '',
          phoneNo:0,
          address:" ",
          passwordConfirm: '',
        });
        navigate('/login'); // redirect to login page
      }
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 400) {
        toast.error(err.response.data.message || 'User already exists!');
      } else {
        toast.error('Registration failed! Please try again.');
      }
    }
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 px-3">
      <div className="w-100" style={{ maxWidth: '500px' }}>
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h2 className="text-center mb-4 fw-bold fs-1">Create an Account</h2>

            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div className="mb-3">
                <label htmlFor="name" className="form-label fs-5 text-black fw-semibold">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-control ${formErrors.name ? 'is-invalid' : ''}`}
                  placeholder="John Doe"
                />
                {formErrors.name && <div className="invalid-feedback">{formErrors.name}</div>}
              </div>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label fs-5 text-black fw-semibold">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-control ${formErrors.email ? 'is-invalid' : ''}`}
                  placeholder="your.email@example.com"
                />
                {formErrors.email && <div className="invalid-feedback">{formErrors.email}</div>}
              </div>

              {/* phone number */}
              <div className="mb-3">
                <label htmlFor="phone" className="form-label fs-5 text-black fw-semibold">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phoneNo"
                  value={formData.phoneNo}
                  onChange={handleChange}
                  className={`form-control ${formErrors.phoneNo ? 'is-invalid' : ''}`}
                  placeholder="9876543212"
                />
                {formErrors.phoneNo && <div className="invalid-feedback">{formErrors.phoneNo}</div>}
              </div>

              {/* address */}
              <div className="mb-3">
                <label htmlFor="address" className="form-label fs-5 text-black fw-semibold">
                  Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className={`form-control ${formErrors.address ? 'is-invalid' : ''}`}
                  placeholder="Enter your address"
                />
                {formErrors.address && <div className="invalid-feedback">{formErrors.address}</div>}
              </div>

              {/* Password */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label fs-5 text-black fw-semibold">
                  Password
                </label>
                <div className="input-group">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`form-control ${formErrors.password ? 'is-invalid' : ''}`}
                    placeholder="Create a password"
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={togglePasswordVisibility}
                  >
                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                  </button>
                </div>
                {formErrors.password && (
                  <div className="invalid-feedback d-block">{formErrors.password}</div>
                )}
                <small className="text-muted">Password must be at least 6 characters long</small>
              </div>

              {/* Confirm Password */}
              <div className="mb-3">
                <label htmlFor="passwordConfirm" className="form-label fs-5 text-black fw-semibold">
                  Confirm Password
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="passwordConfirm"
                  name="passwordConfirm"
                  value={formData.passwordConfirm}
                  onChange={handleChange}
                  className={`form-control ${formErrors.passwordConfirm ? 'is-invalid' : ''}`}
                  placeholder="Re-enter your password"
                />
                {formErrors.passwordConfirm && (
                  <div className="invalid-feedback">{formErrors.passwordConfirm}</div>
                )}
              </div>

              {/* Terms */}
              <div className="form-check mb-3">
                <input id="terms" name="terms" type="checkbox" required className="form-check-input" />
                <label htmlFor="terms" className="form-check-label">
                  I agree to the{' '}
                  <Link to="/terms" className="text-decoration-none text-primary">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="text-decoration-none text-primary">
                    Privacy Policy
                  </Link>
                </label>
              </div>

              {/* Submit */}
              <div className="d-grid">
                <button type="submit" className="btn btn-primary fs-5">
                  Register
                </button>
              </div>
            </form>

            <div className="mt-4 text-center">
              <p className="text-muted">
                Already have an account?{' '}
                <Link to="/login" className="text-decoration-none text-primary fw-semibold">
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
