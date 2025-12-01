import { Link } from 'react-router-dom';
import { FeaturedCourses } from '../components/home/featuredCourses';
import { HeroSection } from '../components/home/heroSection';
import { CategoriesSection } from '../components/home/categoriesSection';

const HomePage = () => {

  return (
    <div className="min-vh-100">
      {/* Hero Section */}
      <HeroSection/>
      

      {/* Categories */}
      <CategoriesSection/>


      {/* Featured Courses */}
      <FeaturedCourses/>
      
         
      {/* Call to Action(CTA) */}
      <section className="text-white py-5" style={{ background: 'linear-gradient(to right, #6610f2, #6f42c1)' }}>
        <div className="container text-center">
        <h2 className="fw-bold mb-3 fs-1">Ready to Start Learning?</h2>
        <p className="lead mb-4 mx-auto fs-3" style={{ maxWidth: '900px' }}>
            Join our community of learners and boost your career with in-demand skills
        </p>
        <Link to="/courses" className="btn btn-light text-primary fw-semibold px-4 py-2 fs-4">
          Explore Courses
        </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
