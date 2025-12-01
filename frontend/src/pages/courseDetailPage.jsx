import  { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuthContext } from '../context/authContext';
import 'react-toastify/dist/ReactToastify.css';
import { toast } from 'react-toastify';

const backendURL='http://localhost:3000'

const CourseDetailPage = () => {
  const [course,setCourse]=useState({})
  const [isLoading,setIsloading]=useState(true)
  const { id } = useParams();
  const navigate = useNavigate();
  const {user}=useAuthContext()
  const [isInCart, setIsInCart] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [cart, setCart] = useState({ items: [] });


  //call getCourseById api by using this backend link
  useEffect(()=>{
    const fetchCourseDetails=async ()=>{
        try{
            const courseDetails=await axios.get(`${backendURL}/api/courses/${id}`)
            setCourse(courseDetails.data)
            console.log(courseDetails.data)
        }catch(err){
            console.log("error while getting the selected course",err)
        }finally{
            setIsloading(false)
        }
    }

    fetchCourseDetails()
  },[id])

   // Fetch user's cart from backend
  useEffect(() => {
    const fetchCart = async () => {
      if (!user) return;
      try {
        const { data } = await axios.get(`${backendURL}/api/cart/${user.userInfo._id}`);
        setCart(data);
      } catch (err) {
        console.error("Error loading cart:", err);
      }
    };

    fetchCart();
  }, [user]);


  const renderStarRating = (rating) => {
    if (!rating) {
      // If no rating, show 5 empty stars
      return Array.from({ length: 5 }, (_, i) => (
        <i key={i} className="bi bi-star text-warning me-1"></i>
      ));
    }

    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    // Full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={`full-${i}`} className="bi bi-star-fill text-warning me-1"></i>);
    }

    // Half star
    if (hasHalfStar) {
      stars.push(<i key="half" className="bi bi-star-half text-warning me-1"></i>);
    }

    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="bi bi-star text-warning me-1"></i>);
    }

    return stars;
  };

  //check if course is already in the cart
  useEffect(() => {
    if (!course?._id || !cart?.items) {
      setIsInCart(false);
      return;
    }

    const inCart = cart.items.some(item => {
      const c = item.course;
      return typeof c === 'string' ? c === course._id : c?._id === course._id;
    });
    setIsInCart(inCart);
  }, [cart, course]);


  //  Add to Cart Handler — uses backend API
  const handleAddToCart = async () => {
    if (!course || !course._id) {
      toast.error("Course data not available. Please try again.");
      return;
    }

    if (!user) {
      toast.info("Please login to add courses to your cart.");
      navigate("/login", { state: { from: `/courses/${id}` } });
      return;
    }

    if (isInCart) {
      navigate("/cart");
      return;
    }

    if (isAddingToCart) return;
    setIsAddingToCart(true);

    //to add count of items on cart icon when add to cart is clicked
    let count = parseInt(localStorage.getItem("cartCount")) || 0;
    count = count + 1;

    localStorage.setItem("cartCount", count);
    window.dispatchEvent(new Event("storage")); // update navbar

    try {
      //  POST request to backend cart
      const response = await axios.post(`${backendURL}/api/cart/add`, {
        userId: user.userInfo._id,
        courseId: course._id,
        quantity: 1,
      });

      //  Update frontend cart immediately
      setCart(response.data);
      setIsInCart(true);
      toast.success("Course added to cart!");
    } catch (error) {
      console.error("Add to cart failed:", error);
      toast.error("Failed to add course to cart.");
    } finally {
      setIsAddingToCart(false);
    }
  };
  

  const handleBuyNow = () => {
    if (!user) {
      toast.info('Please login to purchase courses.');
      navigate('/login', { state: { from: `/courses/${course._id}` } });
      return;
    }

    if (!course) {
      toast.error('Course details not loaded yet.');
      return;
    }

    const buyNowItem = {
      course: course,
      price: course.price,
      quantity: 1,
    };

    navigate('/checkout', { state: { items: [buyNowItem] } });
  };

  if (isLoading)
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );

  if (!course)
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        Course not found or failed to load.
      </div>
    );

  return (
    <div className="bg-light py-5">
      <div className="container">
        <div className="row g-4">
          {/* Left Section */}
          <div className="col-lg-8">
            <div className="card shadow-sm mb-4 overflow-hidden" style={{borderRadius:"30px"}}>
              <img
                src={course.image}
                alt={course.title}
                style={{ height: '400px', objectFit: 'auto' }}
              />
              <div className="card-body">
                <h2 className="fw-bold mb-3 fs-2">{course.title}</h2>

                <div className="d-flex flex-wrap align-items-center mb-3">
                  <div className="d-flex align-items-center me-3">
                    {renderStarRating(course.rating)}
                    <span className="text-warning fw-semibold ms-2">
                      {course.rating?.toFixed(1)}
                    </span>
                  </div>
                  <div className="text-muted d-flex align-items-center">
                    <i className="bi bi-people me-2"></i>
                    <span>{course.enrolled?.toLocaleString()} students enrolled</span>
                  </div>
                </div>

                <p className="text-muted fs-4">{course.description}</p>

                <p className="text-secondary fs-5">
                  Created by{' '}
                  <span className="fw-bold text-primary">
                    {typeof course.instructor === 'object'
                      ? course.instructor.name
                      : 'Unknown Instructor'}
                  </span>
                </p>
              </div>

              {/* Course Topics */}
              <div className="card-body border-top">
                <h5 className="fw-bold mb-3 fs-3">What you'll learn</h5>
                <div className="row fs-5">
                  {course.topics?.map((topic, i) => (
                    <div className="col-md-6 mb-2" key={i}>
                      <div className="d-flex align-items-start">
                        <i className="bi bi-check2-circle text-success me-2"></i>
                        <span>{topic}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Course Modules */}
                <h5 className="fw-bold mt-4 mb-3 fs-3">Course Content</h5>
                  <div className="accordion" id="courseAccordion">
                    {course.modules?.map((module, i) => (
                      <div
                        className="accordion-item mb-3 overflow-hidden border"
                        key={i}
                        style={{
                          borderRadius: "10px",
                          border: "1px solid #dee2e6",
                        }}
                      >
                        <h2 className="accordion-header" id={`heading${i}`}>
                          <button
                            className="accordion-button collapsed fs-5 bg-light"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#collapse${i}`}
                            aria-expanded="false"
                            aria-controls={`collapse${i}`}
                            style={{
                              borderRadius: "10px",
                              boxShadow: "none",
                              border: "none",
                            }}
                          >
                            Module {i + 1}: {module.title}
                          </button>
                        </h2>

                        <div
                          id={`collapse${i}`}
                          className="accordion-collapse collapse"
                          aria-labelledby={`heading${i}`}
                          data-bs-parent="#courseAccordion"
                        >
                          <div className="accordion-body">
                            {module.lessons && module.lessons.length > 0 ? (
                              <ul className="list-group list-group-flush">
                                {module.lessons.map((lesson, j) => (
                                  <li
                                    key={j}
                                    className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() =>
                                      navigate(`/courses/${course._id}/learn`, {
                                        state: { module, lesson, course },
                                      })
                                    }
                                  >
                                    <span>{lesson.title}</span>
                                    <i className="bi bi-play-circle text-primary"></i>
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-muted mb-0">No lessons in this module.</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="col-lg-4">
            <div className="card shadow-sm sticky-top" style={{ top: '20px' }}>
              <div className="card-body">
                <h3 className="fw-bold">${course.price?.toFixed(2)}</h3>

                <div className="d-grid gap-2 mt-4">
                  <button
                    onClick={handleAddToCart}
                    className="btn btn-primary fs-5"
                    disabled={isAddingToCart}
                  >
                    {isAddingToCart
                      ? 'Adding...'
                      : isInCart
                      ? 'Go to Cart'
                      : 'Add to Cart'}
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="btn btn-outline-primary fs-5"
                    disabled={isAddingToCart}
                  >
                    Buy Now
                  </button>
                </div>

                <hr className="my-4" />

                <h6 className="fw-bold mb-3 fs-5">This course includes:</h6>
                <ul className="list-unstyled">
                  <li className="mb-2 d-flex align-items-center text-muted">
                    <i className="bi bi-clock-history me-2"></i> Full lifetime access
                  </li>
                  <li className="d-flex align-items-center text-muted">
                    <i className="bi bi-people me-2"></i>{' '}
                    {course.enrolled?.toLocaleString()} students
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
