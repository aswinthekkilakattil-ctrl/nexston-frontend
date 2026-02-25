import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { FiBell, FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import bekolaLogo from "../assets/bekola-logo.png";

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const isCoordinator = user?.role === "coordinator";
  const isNormalUser = user && !isCoordinator;

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [careersOpen, setCareersOpen] = useState(false);
  const profileRef = useRef(null);

  const handleLogout = () => {
    const role = user?.role;
    logout();

    if (role === "coordinator") {
      navigate("/coordinator/login");
    } else {
      navigate("/auth/login");
    }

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

  /* ================= MOBILE LINK COMPONENT ================= */
  const MobileLink = ({ to, children }) => (
    <Link
      to={to}
      className="block py-3 px-4 hover:bg-gray-100"
      onClick={() => setMenuOpen(false)}
    >
      {children}
    </Link>
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 font-inter font-bold">


<div className="w-full px-4 md:pl-[8.5rem] md:pr-[9.3rem] py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={bekolaLogo}
            alt="Bekola Logo"
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* ================= DESKTOP MENU ================= */}
        <div className="hidden md:flex items-center gap-8">

          {/* -------- NORMAL USER DESKTOP -------- */}
          {isNormalUser && (
            <>
              <Link to="/" className="nav-link">Home</Link>

              <div className="relative">
                <button
                  onClick={() => setCareersOpen(!careersOpen)}
                  className="nav-link flex items-center gap-1"
                >
                  Careers <FiChevronDown size={16} />
                </button>

                {careersOpen && (
                  <div className="absolute top-full left-0 mt-2 w-44 bg-white border rounded-md shadow-lg">
                    <Link
                      to="/jobs"
                      onClick={() => setCareersOpen(false)}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Available Jobs
                    </Link>

                    <Link
                      to="/internship"
                      onClick={() => setCareersOpen(false)}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Internships
                    </Link>
                  </div>
                )}
              </div>

              <Link to="/aboutus" className="nav-link">About Us</Link>
              <Link to="/contact" className="nav-link">Contact</Link>
            </>
          )}

          {/* -------- COORDINATOR DESKTOP -------- */}
          {isCoordinator && (
            <>
              <Link to="/coordinator/dashboard" className="nav-link">
                Home
              </Link>
              <Link to="/coordinator/profile" className="nav-link">
                Profile
              </Link>
              <Link to="/coordinator/payout-dashboard" className="nav-link">
                Payout
              </Link>
            </>
          )}

          {/* -------- AUTH SECTION -------- */}
          {!user && (
            <>
            <Link to="/" className="nav-link">Home</Link>

            <div className="relative">
                <button
                  onClick={() => setCareersOpen(!careersOpen)}
                  className="nav-link flex items-center gap-1"
                >
                  Careers <FiChevronDown size={16} />
                </button>

                {careersOpen && (
                  <div className="absolute top-full left-0 mt-2 w-44 bg-white border rounded-md shadow-lg">
                    <Link
                      to="/jobs"
                      onClick={() => setCareersOpen(false)}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Available Jobs
                    </Link>

                    <Link
                      to="/internship"
                      onClick={() => setCareersOpen(false)}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Internships
                    </Link>
                  </div>
                )}
              </div>
              <Link to="/aboutus" className="nav-link">About Us</Link>

              <Link to="/auth/login" className="nav-link">Login</Link>
              <Link
                to="/auth/signup"
                className="bg-[#681EAB] hover:bg-[#54168A] text-white px-5 py-2 rounded-md transition duration-300 ease-in-out">
                Sign Up
              </Link>
            </>
          )}

          {user && (
            <>
              {isNormalUser && (
                <Link to="/announcements">
                  <button className="relative text-gray-700 hover:text-indigo-600">
                    <FiBell size={22} />
                  </button>
                </Link>
              )}

              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2"
                >
                  <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">
                    {user.email.charAt(0).toUpperCase()}
                  </div>
                  <FiChevronDown />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white border rounded-lg shadow-lg py-2">

                    {/* Normal User Dropdown */}
                    {isNormalUser && (
                      <>
                        <Link
                          to="/profile"
                          className="block px-4 py-2 hover:bg-gray-100"
                          onClick={() => setProfileOpen(false)}
                        >
                          Profile
                        </Link>

                        <Link
                          to="/my-certificates"
                          className="block px-4 py-2 hover:bg-gray-100"
                          onClick={() => setProfileOpen(false)}
                        >
                          My Certificates
                        </Link>

                        <Link
                          to="/support"
                          className="block px-4 py-2 hover:bg-gray-100"
                          onClick={() => setProfileOpen(false)}
                        >
                          Support
                        </Link>

                        <Link
                          to="/bills"
                          className="block px-4 py-2 hover:bg-gray-100"
                          onClick={() => setProfileOpen(false)}
                        >
                          Bills
                        </Link>
                      </>
                    )}

                    {/* Coordinator Dropdown */}
                    {isCoordinator && (
                      <Link
                        to="/coordinator/profile"
                        className="block px-4 py-2 hover:bg-gray-100"
                        onClick={() => setProfileOpen(false)}
                      >
                        Profile
                      </Link>
                    )}

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* ================= MOBILE TOGGLE ================= */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-md">

          {/* -------- NORMAL USER MOBILE -------- */}
          {isNormalUser && (
            <>
              <MobileLink to="/">Home</MobileLink>
              <MobileLink to="/aboutus">About Us</MobileLink>
              <MobileLink to="/contact">Contact</MobileLink>
              <div>
              <button
                onClick={() => setCareersOpen(!careersOpen)}
                className="w-full text-left py-3 px-4 flex items-center justify-between hover:bg-gray-100"
              >
                Careers
                <FiChevronDown
                  size={18}
                  className={`transition-transform ${
                    careersOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {careersOpen && (
                <div className="bg-gray-50">
                  <MobileLink to="/jobs">Available Jobs</MobileLink>
                  <MobileLink to="/internship">Internships</MobileLink>
                </div>
              )}
            </div>
              <MobileLink to="/announcements">Announcements</MobileLink>
              <MobileLink to="/my-certificates">
                My Certificates
              </MobileLink>
            </>
          )}

          {/* -------- COORDINATOR MOBILE -------- */}
          {isCoordinator && (
            <>
              <MobileLink to="/coordinator/dashboard">Home</MobileLink>
              <MobileLink to="/coordinator/profile">Profile</MobileLink>
              <MobileLink to="/coordinator/payout-dashboard">
                Payout
              </MobileLink>
            </>
          )}

          {/* -------- AUTH MOBILE -------- */}
          {!user && (
            <>
              <MobileLink to="/auth/login">Login</MobileLink>
              <MobileLink to="/auth/signup">Sign Up</MobileLink>
              <MobileLink to="/">Home</MobileLink>
              <MobileLink to="/aboutus">About Us</MobileLink>
              <MobileLink to="/contact">Contact</MobileLink>
              <div>
              <button
                onClick={() => setCareersOpen(!careersOpen)}
                className="w-full text-left py-3 px-4 flex items-center justify-between hover:bg-gray-100"
              >
                Careers
                <FiChevronDown
                  size={18}
                  className={`transition-transform ${
                    careersOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {careersOpen && (
                <div className="bg-gray-50">
                  <MobileLink to="/jobs">Available Jobs</MobileLink>
                  <MobileLink to="/internship">Internships</MobileLink>
                </div>
              )}
            </div>
            </>
          )}

          {user && (
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
