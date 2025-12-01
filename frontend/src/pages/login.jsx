import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/authContext";

const LoginPage = () => {
  const [formData, setFormData] = useState({email: '',password: ''});
  const {login}=useAuthContext();
  const navigate=useNavigate()
  const location=useLocation()

  const from=location.state?.from || '/'

  const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value})
  }

  const handleSubmit=async (e)=>{
    e.preventDefault();
    console.log("Login form submitted:",formData)

    //pass the login info to auth context
    await login(formData.email,formData.password)
    navigate(from,{replace:true})
  }

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{maxWidth:"600px",width:"100%"}}>
        <div className="card-body">
          <h3 className="text-center mb-4 text-black fs-2">Log In to Your Account</h3>
          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold fs-5">Email Address</label>
             <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="form-control"
              placeholder="your.email@example.com"
            />
            </div>

            {/* password */}
            <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold fs-5">password</label>
             <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="form-control"
              placeholder="Enter your password"
            />
            </div>

            {/* Remember me + Forget password */}
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="remember-me"/>
                <label className="form-check-label fs-6" htmlFor="rememberMe">Rememeber Me</label>
              </div>
                <Link to="/forgot-password" className="text-decoration-none small text-primary fs-6">Forgot password?</Link>
            </div>

            {/* submit button */}
            <button type="submit" className="btn btn-primary w-100 fs-5">Login</button>
          </form>

          {/* signup link */}
          <p className="text-center mt-4 mb-0">
            Don't have an account?{" "}
            <Link to="/register" className="text-decoration-none text-primary fw-semibold">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  )

}
export default LoginPage