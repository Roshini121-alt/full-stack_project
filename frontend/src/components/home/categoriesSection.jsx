import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const backendUrl = "http://localhost:3000";

export const CategoriesSection = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const result = await axios.get(`${backendUrl}/api/categories`);
        setCategories(result.data || []);
      } catch (err) {
        console.error("Error while getting categories data:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-3 fs-1">Browse Categories</h2>
          <p className="text-muted mx-auto fs-5" style={{ maxWidth: "600px" }}>
            Discover a wide range of courses across popular categories
          </p>
        </div>

        <div className="row g-4">
          {(categories || []).map((category) => (
            <div className="col-6 col-md-4 col-lg-3" key={category._id}>
              {/* ✅ Pass selected category as query param */}
              <Link
                to={`/courses?category=${encodeURIComponent(category.name)}`}
                className="text-decoration-none"
              >
                <div className="card shadow-sm h-100 border-0 hover-shadow">
                  <div className="card-body text-center">
                    <img
                      src={category.icon}
                      alt={category.name}
                      className="img-fluid mb-3"
                      style={{
                        width: "64px",
                        height: "64px",
                        objectFit: "contain",
                        margin: "0 auto",
                      }}
                    />
                    <h6 className="mt-3 fs-4">{category.name}</h6>
                    <p className="text-muted">{category.count || 0} courses</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

 