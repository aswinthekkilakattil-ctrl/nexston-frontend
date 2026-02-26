import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CourseDetail from "./pages/CourseDetail";
import VideoPlayer from "./pages/VideoPlayer";
import Navbar from "./components/Navbar";
import RouteSeo from "./components/RouteSeo";
import Home from "./pages/Home";
import TestPage from "./pages/TestPage";
import TestHistoryPage from "./pages/TestHistoryPage";
import MyCertificates from "./pages/MyCertificates";
import CertificateVerify from "./pages/CertificateVerify";
import Announcements from "./pages/Announcements";
import StudentProfile from "./pages/StudentProfile";
import Bills from "./pages/Bills";
import Support from "./pages/Support";
import Contact from "./pages/Contact";
import VideoUpload from "./pages/AdminVideoUploadPage";
import ForgotPassword from "./pages/ForgotPassword";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import RefundPolicy from "./pages/RefundPolicy";
import ShippingPolicy from "./pages/ShippingPolicy";
import AboutUs from "./pages/AboutUs";
import AvailableJobs from "./pages/AvailableJobs";
import AvailableJobDetail from "./pages/AvailableJobDetail";
import CoordinatorSignup from "./pages/coordinator/CoordinatorSignup";
import CoordinatorLogin from "./pages/coordinator/CoordinatorLogin";
import CoordinatorLayout from "./pages/coordinator/CoordinatorLayout";
import CoordinatorHome from "./pages/coordinator/CoordinatorHome";
import CoordinatorProfile from "./pages/coordinator/CoordinatorProfile";
import CoordinatorPayoutDashboard from "./pages/coordinator/CoordinatorPayoutDashboard";
import CoordinatorPayoutRequest from "./pages/coordinator/CoordinatorPayoutRequest";
import CoordinatorForgotPassword from "./pages/coordinator/CoordinatorForgotPassword";
import CoordinatorVerifyOTP from "./pages/coordinator/CoordinatorVerifyOTP";
import AdminLogin from "./pages/AdminLogin";
import AdminSeoManager from "./pages/AdminSeoManager";
import Products from "./pages/Products";

// ===============================
// Private Route Wrapper
// ===============================
function PrivateRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );
  }

  return user ? children : <Navigate to="/auth/login" />;
}

function AdminRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );
  }

  return user?.role === "seo" ? children : <Navigate to="/seo/login" />;
}

// ===============================
// App
// ===============================
function App() {
  return (
    <AuthProvider>
      <Router>
        <RouteSeo />
        {/* NAVBAR */}
        <Navbar />

        {/* MAIN CONTENT */}
<main className="pt-0 min-h-screen bg-gray-50 overflow-y-auto">
          <Routes>
            {/* Public */}
            <Route path="/" element={<Home />} />

            {/* Auth */}
            <Route path="/auth/signup" element={<Signup />} />
            <Route path="/auth/login" element={<Login  />} />
            <Route path="/seo/login" element={<AdminLogin />} />
            <Route
              path="/seo/dashboard"
              element={
                <AdminRoute>
                  <AdminSeoManager />
                </AdminRoute>
              }
            />

            {/* Dashboard */}
            <Route path="/internship" element={<Dashboard />} />



            {/* Course Detail */}
            <Route
              path="/course/:id"
              element={
                <PrivateRoute>
                  <CourseDetail />
                </PrivateRoute>
              }
            />

            {/* Video Player */}
              <Route
  path="/courses/:courseId/video/:videoId"
  element={
    <PrivateRoute>
      <VideoPlayer />
    </PrivateRoute>
  }
/>


            {/* ✅ FIXED TEST ROUTE (IMPORTANT) */}
            {/* Matches backend + TestPage useParams */}
            <Route
              path="/courses/:course_id/tests/:test_id"
              element={
                <PrivateRoute>
                  <TestPage />
                </PrivateRoute>
              }
            />

            {/* Test History */}
            {/* ✅ Test History — MUST BE FIRST */}
<Route
  path="/courses/:id/tests/history"
  element={
    <PrivateRoute>
      <TestHistoryPage />
    </PrivateRoute>
  }
/>

{/* ✅ Single Test */}
<Route
  path="/courses/:course_id/tests/:test_id"
  element={
    <PrivateRoute>
      <TestPage />
    </PrivateRoute>
  }
/>

            {/* Certificates */}
            <Route
              path="/my-certificates"
              element={
                <PrivateRoute>
                  <MyCertificates />
                </PrivateRoute>
              }
            />

            <Route path="/verify-certificate" element={<CertificateVerify />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/profile" element={<StudentProfile />} />
            <Route path="/bills" element={<Bills />} />
            <Route path="/support" element={<Support />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/videoupload" element={<VideoUpload />} />
            <Route path="/forget-password" element={<ForgotPassword />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/shipping-policy" element={<ShippingPolicy />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/Jobs" element={<AvailableJobs />} />
            <Route path="/jobs/:id" element={<AvailableJobDetail />} />
            <Route path="/coordinator/signup" element={<CoordinatorSignup />} />
            <Route path="/coordinator/login" element={<CoordinatorLogin />} />


            <Route path="/coordinator" element={<CoordinatorLayout />}>
            <Route index element={<CoordinatorHome />} />
            <Route path="dashboard" element={<CoordinatorHome />} />
            <Route path="profile" element={<CoordinatorProfile />} />
            </Route>

            <Route path="/coordinator/payout-dashboard" element={<CoordinatorPayoutDashboard />} />
            <Route path="/coordinator/request-payout" element={<CoordinatorPayoutRequest />} />

            <Route path="/coordinator/forgot-password" element={<CoordinatorForgotPassword />} />
            <Route path="/coordinator/verify-otp" element={<CoordinatorVerifyOTP />} />
            <Route path="/products" element={<Products />} />



            











            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </Router>
    </AuthProvider>
  );
}

export default App;
