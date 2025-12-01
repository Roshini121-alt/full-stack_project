import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 text-center px-4 py-5 bg-light">
      <div>
        <h1 className="display-1 fw-bold text-primary">404</h1>
        <h2 className="fw-bold text-dark mt-3 mb-4">Page Not Found</h2>
        <p className="text-muted fs-5 mb-5 mx-auto" style={{ maxWidth: '500px' }}>
          Oops! The page you are looking for doesn't exist or has been moved.
        </p>

        <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
          <Link to="/" className="btn btn-primary btn-lg px-5 py-2">
            Go to Homepage
          </Link>
          <Link to="/courses" className="btn btn-outline-secondary btn-lg px-5 py-2">
            Browse Courses
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
