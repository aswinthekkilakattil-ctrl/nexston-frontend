import { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

// ===============================
// Hook
// ===============================
export function useAuth() {
  return useContext(AuthContext);
}

// ===============================
// Provider
// ===============================
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // ===============================
  // RESTORE SESSION ON APP LOAD
  // ===============================
  useEffect(() => {
  const storedAccess = sessionStorage.getItem("access");

  if (!storedAccess) {
    setLoading(false);
    return;
  }

  setToken(storedAccess);
  api.defaults.headers.common["Authorization"] =
    `Bearer ${storedAccess}`;

  api
    .get("/auth/me/")
    .then((res) => {
      setUser(res.data);
    })
    .catch(() => {
      sessionStorage.removeItem("access");
      sessionStorage.removeItem("refresh");
      delete api.defaults.headers.common["Authorization"];
      setUser(null);
      setToken(null);
    })
    .finally(() => {
      setLoading(false);
    });
}, []);


  // ===============================
  // LOGIN
  // ===============================
  const login = async (email, password) => {
    const res = await api.post("/auth/login/", { email, password });

    const { access, refresh, user } = res.data;

sessionStorage.setItem("access", access);
sessionStorage.setItem("refresh", refresh);

api.defaults.headers.common["Authorization"] = `Bearer ${access}`;

setToken(access);
setUser(user);

return user;

  };

  // ===============================
  // SIGNUP
  // ===============================
  const signup = async (
  email,
  full_name,
  gender,
  phone,
  college_name,
  batch,
  password,
  password2
) => {
  const res = await api.post("/auth/signup/", {
    email,
    full_name,
    gender,
    phone,
    college_name,
    batch,
    password,
    password2,
  });

  return res.data;
};


  // ===============================
  // LOGOUT
  // ===============================
  const logout = () => {
sessionStorage.removeItem("access");
sessionStorage.removeItem("refresh");
    delete api.defaults.headers.common["Authorization"];
    setUser(null);
    setToken(null);
  };

  const coordinatorLogin = async (email,password) => {
  const res = await api.post("/coordinator/login/", {
    email,
    password,
  });

const { access, refresh, user } = res.data;

sessionStorage.setItem("access", access);
sessionStorage.setItem("refresh", refresh);

api.defaults.headers.common["Authorization"] = `Bearer ${access}`;

setToken(access);
setUser(user);

};

  const seoLogin = async (email, password) => {
    const res = await api.post("/auth/seo-login/", { email, password });
    const { access, refresh, user } = res.data;

    sessionStorage.setItem("access", access);
    sessionStorage.setItem("refresh", refresh);

    api.defaults.headers.common["Authorization"] = `Bearer ${access}`;

    setToken(access);
    setUser(user);

    return user;
  };

  const adminLogin = async (email, password) => {
    const res = await api.post("/admin/login/", { email, password });
    const { access, refresh, user } = res.data;

    sessionStorage.setItem("access", access);
    sessionStorage.setItem("refresh", refresh);

    api.defaults.headers.common["Authorization"] = `Bearer ${access}`;

    setToken(access);
    setUser(user);

    return user;
  };


  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        signup,
        logout,
        coordinatorLogin,
        seoLogin,
        adminLogin,
        isAuthenticated: !!user,
        
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
}


