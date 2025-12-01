import { useEffect } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from "axios"

const backendUrl="http://localhost:3000"

export const FeaturedCourses=()=>{
    const [courses,setCourses]=useState([]);
    const [isLoading,setIsloading]=useState(true);

    //call the get courses api
    useEffect(() => {
        //fetch the data using axios
        const fetchCourses=async ()=>{
            try{
                const result=await axios.get(`${backendUrl}/api/courses`)
                console.log(result.data)

                //save into state
                setCourses(result.data)
            }catch(err){
                console.log(`Error while getting featured courses data ${err}`)
            }finally{
                setIsloading(false)
            }
        }

        fetchCourses()
        
    },[]);

    if (isLoading) {
      return (
        <div className="d-flex justify-content-center align-items-center min-vh-100">
            <div className="spinner-border text-primary" role="status"></div>
        </div>
        );
    }

    const renderStarRating = (rating) => {
        if (!rating) return Array(5).fill().map((_, i) => <i key={i} className="bi bi-star text-warning me-1"></i>);

        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        for (let i = 0; i < fullStars; i++) {
            stars.push(<i key={`full-${i}`} className="bi bi-star-fill text-warning me-1"></i>);
        }

        if (hasHalfStar) {
            stars.push(<i key="half" className="bi bi-star-half text-warning me-1"></i>);
        }

        const emptyStars = 5 - Math.ceil(rating);
        for (let i = 0; i < emptyStars; i++) {
            stars.push(<i key={`empty-${i}`} className="bi bi-star text-warning me-1"></i>);
        }

        return stars;
    };

    return (
        <section className="py-5 bg-white">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
                <h2 className="fw-bold mb-2 fs-1">Featured Courses</h2>
                <p className="text-muted fs-5">Hand-picked courses recommended by our team</p>
                </div>
                <Link to="/courses" className="text-primary fw-medium text-decoration-none fs-4">
                View All Courses →
                </Link>
            </div>
        <div className="row g-4">
            {/* map over courses array and update card values dynamically*/}
            {courses && courses.slice(0,3).map((course)=>(
                <div className='col-md-4' key={course._id}>
                <div className='card h-100 border-0 overflow-hidden' style={{borderRadius: '20px',boxShadow: '0 4px 12px rgba(23, 23, 23, 0.4)'}}>
                    <div className="position-relative" style={{ height: '200px', overflow: 'hidden' }}>
                        <img src={course.image} alt="image" className='w-100 h-100 object-fit-cover"'/>
                        <div className="badge bg-primary position-absolute top-0 end-0 m-2 fs-6">
                            {course.category?.name || 'Uncategorized'}
                        </div>
                    </div>
                    <div className='card-body d-flex flex-column justify-content-between'>
                        <Link to={`/courses/${course._id}`} className="text-decoration-none">
                            <h5 className="card-title fw-bold text-dark mb-2 fs-4">{course.title}</h5>
                        </Link>
                        <p className="text-muted small mb-3 fs-6">{course.description}</p>
                        <div className="d-flex align-items-center mb-2">
                            {renderStarRating(4)}
                            <span className="ms-2 text-muted small">{(course.rating)}</span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center">
                            <span className="fw-bold text-dark">${course.price}</span>
                            <span className="text-muted small">{course.instructor.name}</span>
                        </div>
                    </div>
                </div>
                </div>
            ))}
                

            {!isLoading && (!courses || courses.length === 0) && (
              <div className="col-12 text-center py-4">
                <p className="text-muted">No featured courses available at the moment.</p>
              </div>
            )}
        </div>
    </div>
    </section>
    )
}