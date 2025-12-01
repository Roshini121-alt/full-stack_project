import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { useAuthContext } from "../context/authContext";
import ContentPlayer from "../components/course/contentPlayer";


const backendURL = "http://localhost:3000";

const LessonPlayerPage = () => {
  const { id: courseId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthContext();

  const [course, setCourse] = useState(null);
  const [activeModule, setActiveModule] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [lessonStatuses, setLessonStatuses] = useState(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProgress = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const res = await axios.get(`${backendURL}/api/courses/progress/${courseId}`,config);

      const progressMap = new Map();

      res.data.forEach((item) => {
        progressMap.set(item.lessonId, item.status);
      });

      setLessonStatuses(progressMap);

    } catch (error) {
      console.error("Error fetching progress:", error);
    }
  };


  //  Fetch course details safely
  useEffect(() => {
    const fetchCourseContent = async () => {
      if (!user) return; // Wait for auth

      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(`${backendURL}/api/courses/${courseId}`);
        const data = response.data;

        if (!data) throw new Error("No course data found");

        setCourse(data);

        // Initialize first module/lesson safely
        const firstModule = data.modules?.[0] || null;
        const firstLesson = firstModule?.lessons?.[0] || null;

        setActiveModule(firstModule);
        setActiveLesson(firstLesson);

        fetchProgress();

      } catch (err) {
        console.error("Error loading course:", err);
        setError("Failed to load course content. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourseContent();
  }, [courseId, user]);


  // ---------- CORE FIX ----------
  const handleProgressUpdate = async (lessonId, status) => {
    if (lessonStatuses.get(lessonId) === status) {
      if (status === 'completed') {
        toast.info('Lesson already marked as complete!');
      }
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      await axios.post(`${backendURL}/api/courses/lessons/${lessonId}/status`, { status },config);

      setLessonStatuses(prevMap => {
        const newMap = new Map(prevMap);
        newMap.set(lessonId, status);
        return newMap;
      });

      if (status === 'completed') {
        toast.success('Lesson marked as complete!');
      }
    } catch (err) {
      console.error('Failed to update progress', err);
      toast.error('Could not save your progress.');
    }
  };

  const handleQuizAttempt = (lessonId, isCorrect) => {
    handleProgressUpdate(lessonId, isCorrect ? 'correct' : 'incorrect');
  };

  const handleVideoComplete = (lessonId) => {
    handleProgressUpdate(lessonId, 'completed');
  };


  //  Loading UI
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status" style={{ width: "3rem", height: "3rem" }}>
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  //  Error UI
  if (error) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="card shadow p-5 text-center">
          <h3 className="text-danger mb-3">Error</h3>
          <p className="text-muted">{error}</p>
          <button className="btn btn-primary" onClick={() => navigate("/my-courses")}>
            Back to My Courses
          </button>
        </div>
      </div>
    );
  }

  //  No course found
  if (!course) {
    return (
      <div className="text-center bg-white p-5 rounded shadow-sm">
        <h4 className="fw-semibold mb-2">Course Content Not Found</h4>
        <p className="text-muted mb-4">Your learning journey starts here!</p>
        <Link to="/my-courses" className="btn btn-primary fw-semibold px-4">
          Browse Your Courses
        </Link>
      </div>
    );
  }

  //  Main Layout
  return (
    <div className="d-flex flex-column flex-md-row min-vh-100 bg-light">
      {/* ---------- Sidebar ---------- */}
        <aside className="col-12 col-md-3 bg-white border-end p-3 overflow-auto" style={{ maxHeight: "100vh" }}>
          <h5 className="fw-bold mb-4 text-center border-bottom pb-2">{course.title}</h5>

          {course.modules && course.modules.length > 0 ? (
            course.modules.map((module, idx) => (
              <div key={module._id || idx} className="mb-3">
                {/* Module Title */}
                <div
                  className={`p-3 rounded border mb-2 ${
                    activeModule?._id === module._id ? "bg-primary text-white" : "bg-light"
                  }`}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setActiveModule(module);
                    setActiveLesson(null); // Reset lesson when switching modules
                  }}
                >
                  <h6 className="fw-semibold mb-0">
                    Module {idx + 1}: {module.title}
                  </h6>
                </div>

                {/* Lessons List */}
                {activeModule?._id === module._id && (
                  <ul className="list-unstyled ps-3">
                    {module.lessons?.length > 0 ? (
                      module.lessons.map((lesson, lIdx) => (
                        <li
                          key={lesson._id || lIdx}
                          className={`py-2 ps-2 rounded ${
                            activeLesson?._id === lesson._id
                              ? "fw-bold text-primary text-decoration-underline"
                              : "text-dark"
                          }`}
                          onClick={() => setActiveLesson(lesson)}
                          style={{ cursor: "pointer" }}
                        >
                          <i className="bi bi-play-circle me-2"></i>
                          {lesson.title}
                        </li>
                      ))
                    ) : (
                      <li className="text-muted">No lessons available</li>
                    )}
                  </ul>
                )}
              </div>
            ))
          ) : (
            <p className="text-muted text-center">No modules available.</p>
          )}
        </aside>

         {/* ---------- Main Content ---------- */}
      <main className="flex-grow-1 p-4 overflow-auto">
        <div className="container" style={{ maxWidth: "900px" }}>
          <button
            onClick={() => navigate("/my-courses")}
            className="btn btn-outline-primary mb-4 d-flex align-items-center gap-2"
          >
            <i className="bi bi-arrow-left"></i> Back to Courses
          </button>

          <ContentPlayer
            lesson={activeLesson}
            onQuizAttempt={handleQuizAttempt}
            onVideoComplete={handleVideoComplete}
            isAlreadyCompleted={lessonStatuses.has(activeLesson?._id)}
          />
        </div>
      </main>
    </div>
  );
};

export default LessonPlayerPage;
