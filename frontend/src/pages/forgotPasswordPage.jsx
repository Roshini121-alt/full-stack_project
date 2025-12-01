import React, { useState } from 'react';
import axios from "axios";
import 'react-toastify/dist/ReactToastify.css';
import { toast } from 'react-toastify';

const backendURL = "http://localhost:3000";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error,setError]=useState(null)
  const [loading,setLoading]=useState(false)


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setMessage("Please enter your email address");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(`${backendURL}/api/auth/forgot-password`,{ email });

      setMessage(res.data.message || "Password reset link sent successfully");
      toast.success("Link sent to mail...")

    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong. Try again.");
      setError(err)
      toast.error("Unable to send link to mail")
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "70vh" }}>
      <div className="card shadow p-4" style={{ maxWidth: "500px", width: "100%" , minHeight:"250px"}}>
        
        <h2 className="text-center mb-4 fw-bold">Reset Password</h2>

        {message && (
          <div className={`alert ${error ? "alert-danger" : "alert-success"}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bolder">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

      </div>
    </div>
  );
};

export default ForgotPasswordPage;