import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  useRef,
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshPromise = useRef(null);

  // Prevent duplicate refresh requests
  const refreshSession = () => {
    if (!refreshPromise.current) {
      refreshPromise.current = api.post("/auth/refresh").finally(() => {
        refreshPromise.current = null;
      });
    }

    return refreshPromise.current;
  };

  // Login
  const login = (token) => {
    setAccessToken(token);
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  };

  // Logout
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout failed:", error.response?.data || error.message);
    } finally {
      setAccessToken(null);
      delete api.defaults.headers.common.Authorization;
    }
  };

  // Restore session
  useEffect(() => {
    const restoreAccessToken = async () => {
      try {
        const response = await refreshSession();
        const newAccessToken = response.data.accessToken;

        if (!newAccessToken) {
          throw new Error("Access token not received");
        }

        setAccessToken(newAccessToken);
      } catch (error) {
        console.error(
          "Session restoration failed:",
          error.response?.data || error.message,
        );

        setAccessToken(null);
      } finally {
        setLoading(false);
      }
    };

    restoreAccessToken();
  }, []);

  // Attach access token to Axios
  useEffect(() => {
    if (accessToken) {
      api.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
    } else {
      delete api.defaults.headers.common.Authorization;
    }
  }, [accessToken]);

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        isAuthenticated: Boolean(accessToken),
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
