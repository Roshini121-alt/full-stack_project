import { Link } from "react-router-dom"

export const HeroSection=()=>{
    return (
        <section className="bg-primary bg-gradient text-white py-5">
            <div className="container py-5">
              <div className="row align-items-center">
                <div className="col-md-6 mb-4 mb-md-0">
                  <h1 className="display-5 fw-bold mb-4">
                    Elevate Your Skills with Expert-Led Courses
                  </h1>
                  <p className="lead mb-4 text-light">
                    Fuel your ambition. Master the skills that move industries and minds.
                  </p>
                  <div className="d-flex flex-column flex-sm-row gap-3">
                    <Link to="/courses" className="btn btn-light text-primary fw-semibold px-4 py-2 ">
                      Browse Courses
                    </Link>
                  </div>
                </div>
                <div className="col-md-6">
                    <img 
                        src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1170&q=80" 
                        alt="Learning online" 
                        className="img-fluid rounded shadow"
                      />
                </div>
              </div>
            </div>
        </section>
    )
}