import  { useEffect, useState, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const backendUrl = "http://localhost:3000";

const CoursesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialCategory = searchParams.get("category") || "All";

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("popularity");

  useEffect(() => {
    const fetch = async () => {
      try {
        setIsLoading(true);
        const [coursesRes, categoriesRes] = await Promise.all([
          axios.get(`${backendUrl}/api/courses`),
          axios.get(`${backendUrl}/api/categories`),
        ]);
        setCourses(Array.isArray(coursesRes.data) ? coursesRes.data : []);
        setCategories(Array.isArray(categoriesRes.data) ? categoriesRes.data : []);
      } catch (err) {
        console.error("Failed to fetch data", err);
        toast.error("Failed to load courses");
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, []);

  const getCategoryName = (course) => {
    if (!course) return "";
    if (typeof course.category === "string") return course.category;
    if (course.category && typeof course.category === "object") return course.category.name || "";
    return "";
  };

  // Normalize and handle ONLY $ prices
  const normalizePrice = (p) => {
    if (!p) return NaN;
    if (typeof p === "number") return p;

    // extract numbers only if price contains '$'
    if (typeof p === "string" && p.includes("$")) {
      const cleaned = p.replace(/[^\d.]/g, ""); // remove non-numeric except '.'
      const num = parseFloat(cleaned);
      return Number.isFinite(num) ? num : NaN;
    }

    // ignore non-dollar prices entirely
    return NaN;
  };

  const filteredAndSorted = useMemo(() => {
    let list = Array.isArray(courses) ? [...courses] : [];

    // Category filter
    if (selectedCategory && selectedCategory !== "All") {
      const catLower = selectedCategory.toLowerCase();
      list = list.filter((c) => (getCategoryName(c) || "").toLowerCase() === catLower);
    }

    // Search filter
    const q = searchTerm.trim().toLowerCase();
    if (q) {
      list = list.filter((c) => {
        const title = (c.title || "").toLowerCase();
        const desc = (c.description || "").toLowerCase();
        const instr = (c.instructor?.name || "").toLowerCase();
        const cat = (getCategoryName(c) || "").toLowerCase();
        return title.includes(q) || desc.includes(q) || instr.includes(q) || cat.includes(q);
      });
    }

    // ✅ Price filter (only for $-based prices)
    const minParsed = minPrice === "" ? NaN : parseFloat(minPrice);
    const maxParsed = maxPrice === "" ? NaN : parseFloat(maxPrice);

    list = list.filter((c) => {
      const p = normalizePrice(c.price);
      if (Number.isNaN(p)) return false; // ignore non-dollar prices
      if (!Number.isNaN(minParsed) && p < minParsed) return false;
      if (!Number.isNaN(maxParsed) && p > maxParsed) return false;
      return true;
    });

    // Sorting
    switch (sortBy) {
      case "priceAsc":
        list.sort((a, b) => (normalizePrice(a.price) || 0) - (normalizePrice(b.price) || 0));
        break;
      case "priceDesc":
        list.sort((a, b) => (normalizePrice(b.price) || 0) - (normalizePrice(a.price) || 0));
        break;
      case "rating":
        list.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
        break;
      case "newest":
        list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        break;
      case "popularity":
      default:
        list.sort((a, b) => {
          const ea = parseInt(String(a.enrolled || "").replace(/[^0-9]/g, "")) || 0;
          const eb = parseInt(String(b.enrolled || "").replace(/[^0-9]/g, "")) || 0;
          return eb - ea;
        });
    }

    return list;
  }, [courses, selectedCategory, searchTerm, minPrice, maxPrice, sortBy]);

  const renderStarRating = (rating) => {
    const r = Number(rating || 0);
    const full = Math.floor(r);
    const half = r % 1 >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);
    return (
      <span className="d-inline-flex align-items-center">
        {Array.from({ length: full }).map((_, i) => (
          <i key={`f${i}`} className="bi bi-star-fill text-warning me-1" />
        ))}
        {half && <i className="bi bi-star-half text-warning me-1" />}
        {Array.from({ length: empty }).map((_, i) => (
          <i key={`e${i}`} className="bi bi-star text-warning me-1" />
        ))}
      </span>
    );
  };

  return (
    <div className="min-vh-100 py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="fw-bold">Explore Courses</h1>
          <p className="text-muted">Discover top-quality courses to help you master in-demand skills</p>
        </div>

        <div className="row">
          {/* Sidebar Filters */}
          <aside className="col-lg-3 mb-4">
            <div className="card shadow-sm p-3">
              <h6 className="mb-2 fs-4">Search</h6>
              <div className="input-group mb-3">
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-control"
                  placeholder="Search title/description/instructor..."
                />
                <button className="btn btn-outline-secondary bg-primary text-white" onClick={() => setSearchTerm("")}>
                  Clear
                </button>
              </div>

              <h6 className="mb-2 fs-4 mt-4">Category</h6>
              <div className="list-group mb-3">
                <button
                  className={`list-group-item list-group-item-action ${selectedCategory === "All" ? "active" : ""}`}
                  onClick={() => {
                    setSelectedCategory("All");
                    const qp = new URLSearchParams(location.search);
                    qp.delete("category");
                    navigate({ search: qp.toString() });
                  }}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat._id}
                    className={`list-group-item list-group-item-action ${selectedCategory === cat.name ? "active" : ""}`}
                    onClick={() => {
                      setSelectedCategory(cat.name);
                      const qp = new URLSearchParams(location.search);
                      qp.set("category", cat.name);
                      navigate({ search: qp.toString() });
                    }}
                  >
                    {cat.name} ({cat.count})
                  </button>
                ))}
              </div>

              <h6 className="mt-4 mb-2 fs-4">Price Range ($ only)</h6>
              <div className="d-flex gap-2 mb-3">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Min $"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                />
                <input
                  type="number"
                  className="form-control"
                  placeholder="Max $"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                />
              </div>
              <div className="d-grid mb-3">
                <button
                  className="btn btn-sm btn-outline-secondary bg-primary text-white"
                  onClick={() => {
                    setMinPrice("");
                    setMaxPrice("");
                  }}
                >
                  Reset Price
                </button>
              </div>

              <h6 className="mt-4 mb-2 fs-4">Sort By</h6>
              <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="popularity">Popularity</option>
                <option value="priceAsc">Price: Low → High</option>
                <option value="priceDesc">Price: High → Low</option>
                <option value="rating">Top Rated</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </aside>

          {/* Main Section */}
          <section className="col-lg-9">
            <div className="d-flex justify-content-between align-items-start mb-3 card shadow-sm p-3">
              <div className="fs-5">
                <strong>{filteredAndSorted.length}</strong> course
                {filteredAndSorted.length !== 1 ? "s" : ""} found
              </div>
            </div>

            {isLoading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status" />
              </div>
            ) : filteredAndSorted.length === 0 ? (
              <div className="card p-4 text-center">
                <h5>No courses match your filters</h5>
                <p className="text-muted">Try adjusting filters or search terms.</p>
              </div>
            ) : (
              <div className="row g-4">
                {filteredAndSorted.map((course) => (
                  <div key={course._id || course.id} className="col-md-6 col-lg-4">
                    <div className="card h-100 shadow-sm">
                      <div style={{ height: "180px", overflow: "hidden" }}>
                        <img
                          src={course.image || "https://via.placeholder.com/400x250"}
                          alt={course.title}
                          className="w-100"
                          style={{ objectFit: "auto", height: "100%" }}
                          onError={(e) => (e.target.src = "https://via.placeholder.com/400x250")}
                        />
                      </div>
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title mb-1">
                          <Link to={`/courses/${course._id || course.id}`} className="text-decoration-none text-dark">
                            {course.title}
                          </Link>
                        </h5>
                        <small className="text-muted">{getCategoryName(course)}</small>
                        <p className="text-muted small mb-2">{course.description}</p>
                        <div className="mb-2">
                          {renderStarRating(course.rating)}
                          <small className="text-muted ms-2">
                            ({Number(course.rating || 0).toFixed(1)})
                          </small>
                        </div>
                        <div className="mt-auto d-flex justify-content-between align-items-center">
                          <div className="fw-bold fs-5">
                            ${course.price}
                          </div>
                          <Link to={`/courses/${course._id || course.id}`} className="btn btn-sm btn-outline-primary">
                            View
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
