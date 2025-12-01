import { NavLink,Link, useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/authContext";
import { useState,useRef,useEffect } from "react";

const Navbar=()=>{
  const {user,logout}=useAuthContext();
  const navigate=useNavigate()
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [cartCount, setCartCount] = useState(parseInt(localStorage.getItem("cartCount")) || 0);

  useEffect(() => {
    const updateCartCount = () => {
      setCartCount(parseInt(localStorage.getItem("cartCount")) || 0);
    };

    window.addEventListener("storage", updateCartCount);
    return () => window.removeEventListener("storage", updateCartCount);
  }, []);

  useEffect(()=>{
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {document.removeEventListener("mousedown", handleClickOutside);};
  },[])

  useEffect(()=>{
    setDropdownOpen(false)
  },[user])


  const handleLogout = () => {
    console.log("logged out")
    logout()
    navigate('/');
  };

  return (
    <div className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3">
      <div className="container">
        <Link className="navbar-brand fw-bold text-grey fs-1" to="/">IgniteEdu</Link>

        {/* toggler(Mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        ><span className="navbar-toggler-icon"></span></button>

        {/* links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className="nav-link fs-4" to="/courses">Courses</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link position-relative d-inline-block" to="/cart">
                <i className="bi bi-cart-fill fw-bold fs-3" style={{ fontSize: "1.5rem" }}></i>

                {cartCount > 0 && (
                  <span  className="position-absolute bg-danger text-white rounded-circle d-flex justify-content-center align-items-center" 
                         style={{top: "0px",right: "-6px",width: "18px",height: "18px",fontSize: "12px"}}>
                    {cartCount}
                  </span>
                )}
              </NavLink>
            </li>


            {/* conditional rendering for user login and logout*/}
            {user && (
              <div className="dropdown" ref={dropdownRef}>
              <button
                className="btn btn-outline-none dropdown-toggle"
                type="button"
                id="userDropdown"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >

                <img alt="User"
                    className="rounded-circle img-fluid"
                    style={{ width: "40px", height: "40px", objectFit: "cover" }} 
                    src="https://static.vecteezy.com/system/resources/thumbnails/007/407/996/small/user-icon-person-icon-client-symbol-login-head-sign-icon-design-vector.jpg"/>
              </button>

              <ul className={`dropdown-menu dropdown-menu-end ${dropdownOpen ? 'show' : ''}`} aria-labelledby="userDropdown">
                <li className="dropdown-header text-muted small">
                  Signed in as <br />
                  <strong className="text-dark">{user.userInfo.name}</strong>
                </li>

                <li>
                  <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    Profile Settings
                  </Link>
                </li>

                <li>
                  <Link to="/my-courses" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    My Courses
                  </Link>
                </li>

                {user.userInfo.role === 'instructor' && (
                <li>
                  <Link to="/instructor/dashboard" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    Instructor Dashboard
                  </Link>
                </li>
                )}

                <li><hr className="dropdown-divider" /></li>

                <li>
                  <button
                    className="dropdown-item text-danger"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          )} 

          {!user && (
            <li className="nav-item">
             <NavLink to="/login" className="btn btn-primary ms-lg-3 fs-4">Login</NavLink>
            </li>
          )}
          </ul>
        </div>
      </div>
    </div>
  )
}
export default Navbar;