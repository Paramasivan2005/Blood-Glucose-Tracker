import react, { createContext, useState, useContext, useEffect } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(null);
  const [loading, setLoading] = useState(true);
  // Prevent duplicate refresh API requests
  let refreshPromise = null;

  const refreshSession = () => {
    if (!refreshPromise) {
      refreshPromise = api.post("/auth/refresh").finally(() => {
        refreshPromise = null;
      });
    }

    return refreshPromise;
  };

  // saving access token
  const login = (token) => {
    setAccessToken(token);
  };

  // remove access token
  const logout = () => {
    setAccessToken(null);
    delete api.defaults.headers.common.Authorization;
  };

  // restore access token using refresh token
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

  //   attach access token to api request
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
