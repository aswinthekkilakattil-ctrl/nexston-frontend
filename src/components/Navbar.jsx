import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { FiBell, FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import bekolaLogo from "../assets/bekola-logo.png";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const isCoordinator = location.pathname.startsWith("/coordinator");

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const [careersOpen, setCareersOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/auth/login");
    setMenuOpen(false);
    setProfileOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 font-[Inter]">
      <div className="w-full px-6 py-3 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-2">
          <img src={bekolaLogo} alt="Bekola Logo" className="h-16 w-auto object-contain" />
        </Link>

        {/* ================= DESKTOP MENU ================= */}
        <div className="hidden md:flex items-center gap-8">

          <Link to="/" className="nav-link">Home</Link>

          {!isCoordinator && (
            <>
              <div className="relative">
                <button
                  onClick={() => setCareersOpen(!careersOpen)}
                  className="nav-link flex items-center gap-1"
                >
                  Careers <FiChevronDown size={16} />
                </button>

                {careersOpen && (
                  <div className="absolute top-full left-0 mt-2 w-44 bg-white border rounded-md shadow-lg">
                    <Link to="/jobs" className="block px-4 py-2 hover:bg-gray-100">Available Jobs</Link>
                    <Link to="/careers/internships" className="block px-4 py-2 hover:bg-gray-100">Internships</Link>
                    <Link to="/careers/apply" className="block px-4 py-2 hover:bg-gray-100">Apply Now</Link>
                  </div>
                )}
              </div>

              <span><Link to="/aboutus" className="nav-link">About Us</Link></span>
              <span><Link to="/contact" className="nav-link">Contact</Link></span>

              {!user && (
                <>
                  <Link to="/auth/login" className="nav-link">Login</Link>
                  <Link to="/auth/signup" className="bg-indigo-600 text-white px-5 py-2 rounded-md">
                    Sign Up
                  </Link>
                </>
              )}

              {user && (
                <>
                  <Link to="/announcements">
                    <button className="relative text-gray-700 hover:text-indigo-600">
                      <FiBell size={22} />
                    </button>
                  </Link>

                  <div className="relative" ref={profileRef}>
                    <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">
                        {user.email.charAt(0).toUpperCase()}
                      </div>
                      <FiChevronDown />
                    </button>

                    {profileOpen && (
                      <div className="absolute right-0 mt-2 w-52 bg-white border rounded-lg shadow-lg py-2">
                        <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">Profile</Link>
                        <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50">
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </>
          )}
        </div>

        <button className="md:hidden text-gray-700" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-md">

          <MobileLink to="/">Home</MobileLink>

          {!isCoordinator && (
            <>
              <MobileLink to="/contact">Contact</MobileLink>

              <button
                onClick={() => setCareersOpen(!careersOpen)}
                className="w-full text-left py-3 px-4 hover:bg-gray-100 flex justify-between items-center"
              >
                Careers <FiChevronDown />
              </button>

              {careersOpen && (
                <div className="pl-4">
                  <MobileLink to="/jobs">Available Jobs</MobileLink>
                  <MobileLink to="/careers/internships">Internships</MobileLink>
                  <MobileLink to="/careers/apply">Apply Now</MobileLink>
                </div>
              )}

              {!user && (
                <>
                  <MobileLink to="/auth/login">Login</MobileLink>
                  <MobileLink to="/auth/signup">Sign Up</MobileLink>
                </>
              )}

              {user && (
                <>
                  <MobileLink to="/announcements">Announcements</MobileLink>
                  <MobileLink to="/profile">Profile</MobileLink>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50">
                    Logout
                  </button>
                </>
              )}
            </>
          )}
        </div>
      )}
    </nav>
  );
}

const MobileLink = ({ to, children }) => (
  <Link to={to} className="block py-3 px-4 hover:bg-gray-100">
    {children}
  </Link>
);

export default Navbar;
