import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthContext } from "../context/authContext";
import axios from "axios";

const backendURL = "http://localhost:3000";

const PaymentSuccessPage = () => {
  const [purchasedItems, setPurchasedItems] = useState([]);
  const { user } = useAuthContext();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("checkoutItems") || "[]");

    if (items.length > 0 && user?.token) {
      const purchasedCourseIds = items.map((item) =>
        item.course ? item.course._id : item._id
      );

      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const processPurchase = async () => {
        // 1. Enroll user in all courses (ONE BY ONE)
        for (const item of items) {
          const course = item.course || item;

          await axios.post(
            `${backendURL}/api/courses/${course._id}/enroll`,
            {},
            config
          );
        }

        // 2. REMOVE purchased items ONCE
        await axios.post(`${backendURL}/api/cart/remove-purchased`, {
          userId: user.userInfo._id,
          courseIds: purchasedCourseIds,
        });
      };

      processPurchase();
    }

    setPurchasedItems(items);
    localStorage.removeItem("checkoutItems");
  }, []);


  return (
    <div className="container py-5 text-center">
      <div className="mb-4">
        <div
          className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle"
          style={{ width: "100px", height: "100px" }}
        >
          <i className="bi bi-check-circle-fill text-success fs-1"></i>
        </div>
      </div>

      <h2 className="fw-bold text-success mb-3">Payment Successful!</h2>
      <p className="text-muted mb-4">
        Thank you for your purchase. You now have full access to your purchased courses.
      </p>

      <div className="row justify-content-center">
        {purchasedItems.length > 0 ? (
          purchasedItems.map((item, index) => {
            const course = item.course || item;

            return (
              <div key={index} className="col-md-6 col-lg-4 mb-4">
                <div className="card shadow-sm border-0 rounded-4">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="card-img-top rounded-top-4"
                    style={{ height: "180px", objectFit: "cover" }}
                  />
                  <div className="card-body text-start">
                    <h6 className="fw-semibold mb-1">{course.title}</h6>
                    <p className="text-muted small mb-2">
                      {course.category?.name || "General"}
                    </p>
                    <p className="fw-bold text-primary mb-0">
                      ${course.price ? course.price.toFixed(2) : "0.00"}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-muted">No items found.</p>
        )}
      </div>

      <div className="mt-4">
        <Link to="/my-courses" className="btn btn-primary me-3 px-4">
          Go to My Courses
        </Link>
        <Link to="/courses" className="btn btn-outline-secondary px-4">
          Browse More Courses
        </Link>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;

