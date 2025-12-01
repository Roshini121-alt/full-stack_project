import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useAuthContext } from '../context/authContext';

const backendURL = 'http://localhost:3000';

const MyCoursesPage = () => {
  const { user } = useAuthContext();
  const [purchasedCourses, setPurchasedCourses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getMyCourses = async () => {
      if (!user) return;

      try {
        setLoading(true);
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };

        const res = await axios.get(`${backendURL}/api/courses/my-courses`, config);
        setPurchasedCourses(res.data);
      } catch (err) {
        console.error('Error fetching my courses:', err);
        toast.error('Failed to load your courses.');
      } finally {
        setLoading(false);
      }
    };

    getMyCourses();
  }, [user]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <h1 className="fw-bold mb-4">My Learning</h1>
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="mx-auto" style={{ maxWidth: '1000px' }}>
        <h1 className="fw-bold mb-4 text-center">My Learnings</h1>

        {purchasedCourses.length === 0 ? (
          <div className="text-center bg-white p-5 rounded shadow-sm">
            <h4 className="fw-semibold mb-2">You haven't purchased any courses yet.</h4>
            <p className="text-muted mb-4">Start learning new skills today!</p>
            <Link to="/courses" className="btn btn-primary fw-semibold px-4">
              Browse Courses
            </Link>
          </div>
        ) : (
          <div className="row g-4">
            {purchasedCourses.map((course) => (
              <div key={course._id} className="col-md-6 col-lg-4">
                <Link
                  to={`/courses/${course._id}/learn`}
                  className="text-decoration-none text-dark"
                >
                  <div className="card h-100 shadow-sm border-0 hover-shadow">
                    <img
                      src={course.image || 'https://via.placeholder.com/400x300'}
                      alt={course.title}
                      className="card-img-top"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300';
                      }}
                      style={{ height: "200px",width: "100%",objectFit: "contain",backgroundColor: "black",padding: "5px",objectPosition: "center", borderRadius: "8px",}}
                    />
                    <div className="card-body">
                      <h5 className="card-title fw-bold">{course.title}</h5>
                      <p className="text-muted mb-2">
                        {course.instructor?.name || 'IgniteEdu'}
                      </p>
                      <Link to={`/courses/${course._id}/learn`}>
                        <button className='btn btn-sm btn-outline-secondary bg-primary text-white'>Continue Learning</button>
                      </Link>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCoursesPage;
