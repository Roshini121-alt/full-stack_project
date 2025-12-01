import { Link, useLocation } from "react-router-dom";

const PaymentFailedPage = () => {
  const location = useLocation();

  // Read ?reason=cancelled or ?reason=failed from URL
  const queryParams = new URLSearchParams(location.search);
  const reason = queryParams.get("reason") || "failed";
  const msg=queryParams.get("msg");

  let title = "Payment Unsuccessful";
  let message = "Something went wrong while processing your payment.";
  let iconClass = "bi-x-circle-fill text-danger";
  let iconBg = "bg-danger bg-opacity-10";

  if (reason === "cancelled") {
    title = "Payment Cancelled";
    message = "You cancelled the payment before completing.";
    iconClass = "bi-exclamation-circle-fill text-warning";
    iconBg = "bg-warning bg-opacity-10";
  } else if (reason === "failed") {
    title = "Payment Failed";
    message = "We couldn't complete your payment. Please try again.";
  }

  return (
    <div className="container py-5 text-center">
      {/* Failure/Cancel Icon */}
      <div className="mb-4">
        <div
          className={`d-inline-flex align-items-center justify-content-center ${iconBg} rounded-circle`}
          style={{ width: "100px", height: "100px" }}
        >
          <i className={`${iconClass} fs-1`}></i>
        </div>
      </div>

      <h2 className="fw-bold mb-3">{title}</h2>
      <p className="text-muted mb-4">{message}</p>

      {msg && (
        <p className="text-danger fw-semibold mt-2">
          Reason: {decodeURIComponent(msg)}
        </p>
      )}

      <div className="mt-4">
        <Link to="/checkout" className="btn btn-primary me-3 px-4">
          Try Again
        </Link>
        <Link to="/cart" className="btn btn-outline-secondary me-3 px-4">
          Go to Cart
        </Link>
        <Link to="/" className="btn btn-outline-dark px-4">
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default PaymentFailedPage;
