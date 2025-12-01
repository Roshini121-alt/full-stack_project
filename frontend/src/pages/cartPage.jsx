import  { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAuthContext } from "../context/authContext";
import axios from "axios";

const backendURL = "http://localhost:3000";

const CartPage = () => {
  const navigate = useNavigate();
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState(null)
  const {user}=useAuthContext()
  const [cart, setCart] = useState({ items: [] });

  const renderInstructorName = (instructor) => instructor?.name || "IgniteEdu";

  // Fetch user's cart from DataBase
  useEffect(() => {
    if (!user) {
      toast.info("Please login to view your cart.");
      navigate("/login");
      return;
    }

    const fetchCart = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${backendURL}/api/cart/${user.userInfo._id}`);
        setCart(response.data);
        console.log("cartitems",response.data)
      } catch (err) {
        console.error("Error fetching cart:", err);
        setError("Failed to load your cart.");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [user, navigate]);

  // Remove item from cart
  const handleRemoveItem = async (courseId) => {
    if (!courseId) return;

    //to add count of items on cart icon when remove from cart is clicked
    let count = parseInt(localStorage.getItem("cartCount")) || 0;
    if (count > 0) {
      count = count - 1;
      localStorage.setItem("cartCount", count);
      window.dispatchEvent(new Event("storage"));
    }


    try {
      setLoading(true);
      await axios.delete(`${backendURL}/api/cart/remove/${courseId}`, {
        data:{ userId: user.userInfo._id }
      });

      // update state after successful removal
      setCart((prev) => ({
        ...prev,
        items: prev.items.filter((item) => item.course?._id !== courseId),
      }));

      toast.success("Item removed from cart");
    } catch (err) {
      console.error("Error removing item:", err);
      toast.error("Failed to remove item");
    } finally {
      setLoading(false);
    }
  };

  // Clear all items
  const handleClearCart = async () => {
    if (window.confirm("Are you sure you want to clear your entire cart?")) {
      try {
        setLoading(true);
        await axios.delete(`${backendURL}/api/cart/clear/${user.userInfo._id}`);
        setCart({ items: [] });

        //to make count of items on cart icon to 0 when clear cart is clicked
        localStorage.setItem("cartCount", 0);
        window.dispatchEvent(new Event("storage"));

        toast.success("Cart cleared");
      } catch (err) {
        console.error("Error clearing cart:", err);
        toast.error("Failed to clear cart");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCheckout = () => navigate("/checkout",{replace:true,state:{items:cart.items}});
  const handleRetry = () => window.location.reload();

  const cartItems = cart?.items || [];
  const total = cartItems.reduce((sum, item) => sum + (item.course?.price || 0),0);

  // Loading UI
  if (loading) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center vh-100">
        <div
          className="spinner-border text-primary mb-3"
          style={{ width: "3rem", height: "3rem" }}
          role="status"
        ></div>
        <p className="text-muted">Loading your cart...</p>
        <button
          onClick={handleRetry}
          className="btn btn-link text-decoration-underline mt-2"
        >
          Taking too long? Retry
        </button>
      </div>
    );
  }

  // Error UI
  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger shadow-sm" role="alert">
          <strong>Error:</strong> {error}
          <div className="mt-3">
            <button onClick={handleRetry} className="btn btn-danger">
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Empty Cart UI
  if (!cart || cartItems.length === 0) {
    return (
      <div className="container py-5">
        <div className="card text-center shadow-sm border-0 p-5">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="mx-auto mb-3"
            width="80"
            height="80"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M17 13a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <h4 className="fw-bold mb-2">Your cart is empty</h4>
          <p className="text-muted mb-4">
            Looks like you haven't added any courses yet.
          </p>
          <Link to="/courses" className="btn btn-primary px-4 py-2 fw-semibold">
            Browse Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <h1 className="fw-bold mb-4">Your Shopping Cart</h1>

        <div className="row g-4">
          {/* Cart Items */}
          <div className="col-lg-8">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0 fw-semibold">
                  Cart Items ({cartItems.length})
                </h5>
                {cartItems.length > 0 && (
                  <button
                    onClick={handleClearCart}
                    className="btn btn-sm btn-outline-danger fw-semibold"
                  >
                    Clear Cart
                  </button>
                )}
              </div>

              <ul className="list-group list-group-flush">
                {cartItems.map((item, index) => (
                  <li
                    key={item.course?._id || item._id || index}
                    className="list-group-item d-flex align-items-start p-3"
                  >
                    <img
                      src={
                        item.course?.image ||
                        "https://via.placeholder.com/150"
                      }
                      alt={item.course?.title || "Course"}
                      className="rounded me-3"
                      style={{
                        width: "120px",
                        height: "90px",
                        objectFit: "cover",
                      }}
                      onError={(e) =>
                        (e.target.src = "https://via.placeholder.com/150")
                      }
                    />
                    <div className="flex-grow-1">
                      <h6 className="fw-bold mb-1">
                        {item.course?._id ? (
                          <Link
                            to={`/courses/${item.course._id}`}
                            className="text-decoration-none text-dark"
                          >
                            {item.course?.title || "Course not found"}
                          </Link>
                        ) : (
                          <span>{item.course?.title || "Course not found"}</span>
                        )}
                      </h6>
                      <p className="text-muted small mb-2">
                        By {renderInstructorName(item.course?.instructor)}
                      </p>
                      <button
                        onClick={() => handleRemoveItem(item.course?._id)}
                        className="btn btn-link text-danger p-0 small fw-semibold"
                        disabled={loading}
                      >
                        {loading ? "Removing..." : "Remove"}
                      </button>
                    </div>
                    <div className="text-end ms-3 fw-bold text-dark">
                      ${(item.course?.price || 0).toFixed(2)}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4">
            <div className="card shadow-sm border-0 position-sticky" style={{ top: "90px" }}>
              <div className="card-body">
                <h5 className="fw-bold mb-4">Order Summary</h5>
                <hr />
                <div className="d-flex justify-content-between fw-bold fs-5 mt-3">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="btn btn-primary w-100 mt-4 fw-semibold"
                  disabled={cartItems.length === 0 || loading}
                >
                  {loading ? "Processing..." : "Proceed to Checkout"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
