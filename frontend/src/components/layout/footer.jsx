import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light pt-4 pb-3 mt-auto">
      <div className="container py-5">
        <div className="row">
          {/* Logo and Description */}
          <div className="col-md-4 mb-3">
            <Link to="/" className="d-flex align-items-center mb-3 text-decoration-none">
              <span className="fs-2 fw-bold text-primary">IgniteEdu</span>
            </Link>
            <p className="text-light fs-5">
              Empower your learning journey with our curated courses from top educators.
            </p>
            <div className="d-flex gap-3">
              <a href="https://facebook.com" target="_blank" className="text-light fs-4">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://twitter.com" target="_blank" className="text-light fs-4">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="https://instagram.com" target="_blank" className="text-light fs-4">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://linkedin.com" target="_blank" className="text-light fs-4">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="mb-3 fs-3 fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/" className="text-light text-decoration-none fs-5">Home</Link>
              </li>
              <li>
                <Link to="/courses" className="text-light text-decoration-none fs-5">Courses</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h5 className="mb-3 fs-3 fw-bold">Contact Us</h5>
            <ul className="list-unstyled">
              <li className="d-flex align-items-start mb-2">
                <i className="bi bi-geo-alt-fill me-2 text-primary"></i>
                <span>Cyberabad, Hyderabad</span>
              </li>
              <li className="d-flex align-items-start mb-2">
                <i className="bi bi-envelope-fill me-2 text-primary"></i>
                <span>info@igniteedu.com</span>
              </li>
              <li className="d-flex align-items-start mb-2">
                <i className="bi bi-telephone-fill me-2 text-primary"></i>
                <span>+9199999999</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary" />
        <div className="text-center pt-3">
          <p className="text-light mb-0 fs-5">
            © {currentYear} IgniteEdu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
