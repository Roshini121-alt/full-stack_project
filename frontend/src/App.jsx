import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/login";
import HomePage from "./pages/homePage";
import Navbar from "./components/layout/navbar";
import Footer from "./components/layout/footer";
import RegisterPage from "./pages/registerPage";
import CoursesPage from "./pages/coursesPage";
import CourseDetailPage from "./pages/courseDetailPage";
import "./app.css";
import PrivateRoute from "./components/privateRoute";
import MyCoursesPage from "./pages/myCoursesPage";
import LessonPlayerPage from "./pages/lessonPlayerPage";
import ProfilePage from "./pages/profilePage";
import CartPage from "./pages/cartPage";
import CheckoutPage from "./pages/checkOutPage";
import PaymentSuccessPage from "./pages/PaymentSuccessPage";
import PaymentFailedPage from "./pages/paymentFailedPage";
import { ToastContainer } from "react-toastify";
import NotFoundPage from "./pages/notFoundPage";

// Stripe Imports
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import ForgotPasswordPage from "./pages/forgotPasswordPage";
import ResetPasswordPage from "./pages/resetPasswordPage";

// Load Stripe
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISH_KEY);

function App() {
  return (
      <div className="d-flex flex-column min-vh-100">
        
        <Navbar />

        <main>
          <Routes>

            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/courses/:id" element={<CourseDetailPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage/>} />
            <Route path="/reset-password/:token" element={<ResetPasswordPage/>} />

            {/* PAYMENT ROUTES MUST BE PUBLIC */}
            <Route
              path="/checkout"
              element={
                <Elements stripe={stripePromise}>
                  <CheckoutPage />
                </Elements>
              }
            />
              
            <Route path="/payment-success" element={<PaymentSuccessPage />} />
            <Route path="/payment-failed" element={<PaymentFailedPage />} />

            {/* PROTECTED ROUTES */}
            <Route element={<PrivateRoute />}>
              <Route path="/my-courses" element={<MyCoursesPage />} />
              <Route path="/courses/:id/learn" element={<LessonPlayerPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/cart" element={<CartPage />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />

          </Routes>
        </main>

        <Footer />
        <ToastContainer position="top-right" autoClose={2000} />
      </div>
  );
}

export default App;