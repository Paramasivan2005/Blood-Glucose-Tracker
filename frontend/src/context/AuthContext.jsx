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
  const accessTokenRef = useRef(null);

  // Keep the latest token available to Axios immediately
  accessTokenRef.current = accessToken;

  // Refresh access token only once at a time
  const refreshSession = () => {
    if (!refreshPromise.current) {
      refreshPromise.current = api
        .post("/auth/refresh")
        .then((response) => {
          const newAccessToken = response.data.accessToken;

          if (!newAccessToken) {
            throw new Error("Access token not received");
          }

          return newAccessToken;
        })
        .finally(() => {
          refreshPromise.current = null;
        });
    }

    return refreshPromise.current;
  };

  // Login
  const login = (token) => {
    accessTokenRef.current = token;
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
      accessTokenRef.current = null;
      setAccessToken(null);

      delete api.defaults.headers.common.Authorization;
    }
  };

  // Restore session when application starts
  useEffect(() => {
    const restoreAccessToken = async () => {
      try {
        const newAccessToken = await refreshSession();

        accessTokenRef.current = newAccessToken;
        setAccessToken(newAccessToken);
      } catch (error) {
        console.error(
          "Session restoration failed:",
          error.response?.data || error.message,
        );

        accessTokenRef.current = null;
        setAccessToken(null);
      } finally {
        setLoading(false);
      }
    };

    restoreAccessToken();
  }, []);

  // Axios interceptors
  useEffect(() => {
    // Attach the latest access token to every request
    const requestInterceptor = api.interceptors.request.use(
      (config) => {
        const token = accessTokenRef.current;

        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
      },
      (error) => Promise.reject(error),
    );

    // Handle expired access tokens
    const responseInterceptor = api.interceptors.response.use(
      (response) => response,

      async (error) => {
        const originalRequest = error.config;

        if (!originalRequest || error.response?.status !== 401) {
          return Promise.reject(error);
        }

        // Do not refresh authentication-related requests
        const excludedUrls = [
          "/auth/login",
          "/auth/register",
          "/auth/refresh",
          "/auth/logout",
          "/auth/forgot-password",
          "/auth/verify-otp",
          "/auth/reset-password",
        ];

        const isAuthRequest = excludedUrls.some((url) =>
          originalRequest.url?.includes(url),
        );

        if (isAuthRequest) {
          return Promise.reject(error);
        }

        // Prevent infinite retry
        if (originalRequest._retry) {
          accessTokenRef.current = null;
          setAccessToken(null);

          delete api.defaults.headers.common.Authorization;

          return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
          // Get a new access token
          const newAccessToken = await refreshSession();

          // Update token immediately
          accessTokenRef.current = newAccessToken;
          setAccessToken(newAccessToken);

          api.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;

          // Update original request
          originalRequest.headers = originalRequest.headers || {};

          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

          // Retry failed request
          return api(originalRequest);
        } catch (refreshError) {
          console.error(
            "Automatic token refresh failed:",
            refreshError.response?.data || refreshError.message,
          );

          // Clear session if refresh token is invalid or expired
          if (refreshError.response?.status === 401) {
            accessTokenRef.current = null;
            setAccessToken(null);

            delete api.defaults.headers.common.Authorization;
          }

          return Promise.reject(refreshError);
        }
      },
    );

    // Clean up interceptors
    return () => {
      api.interceptors.request.eject(requestInterceptor);
      api.interceptors.response.eject(responseInterceptor);
    };
  }, []);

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