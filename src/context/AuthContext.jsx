import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("imnext_token"));
  const [loading, setLoading] = useState(true);

  // Fetch user profile on mount or when token changes
  useEffect(() => {
    async function loadProfile() {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_BASE_URL}/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const profile = await res.json();
          setUser(profile);
        } else {
          // Token expired or invalid
          logout();
        }
      } catch (error) {
        console.error("Failed to load profile from backend:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [token]);

  // 1. Passwordless link request
  const sendEmailLink = async (email) => {
    const res = await fetch(`${API_BASE_URL}/auth/email-link`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.reason || "Failed to send magic link");
    }
  };

  // 2. Verify passwordless email link
  const verifyEmailLink = async (email, tokenVal) => {
    const res = await fetch(`${API_BASE_URL}/auth/email-link/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, token: tokenVal }),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.reason || "Verification failed");
    }

    const data = await res.json();
    localStorage.setItem("imnext_token", data.token);
    setToken(data.token);
    setUser(data.user);
    return data.isNewUser;
  };

  // 3. Send SMS OTP to phone
  const sendPhoneOTP = async (phone) => {
    const res = await fetch(`${API_BASE_URL}/auth/phone/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.reason || "Failed to send SMS code");
    }
  };

  // 4. Verify SMS OTP code
  const verifyPhoneOTP = async (phone, code) => {
    const res = await fetch(`${API_BASE_URL}/auth/phone/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, code }),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.reason || "Code verification failed");
    }

    const data = await res.json();
    localStorage.setItem("imnext_token", data.token);
    setToken(data.token);
    setUser(data.user);
    return data.isNewUser;
  };

  // 5. Save/Update Profile
  const updateProfile = async (profileData) => {
    if (!token) throw new Error("No active session");

    const res = await fetch(`${API_BASE_URL}/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(profileData),
    });

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.reason || "Failed to update profile");
    }

    const updatedProfile = await res.json();
    setUser(updatedProfile);
    return updatedProfile;
  };

  // 6. Logout
  const logout = () => {
    localStorage.removeItem("imnext_token");
    setToken(null);
    setUser(null);
  };

  const val = {
    user,
    token,
    loading,
    sendEmailLink,
    verifyEmailLink,
    sendPhoneOTP,
    verifyPhoneOTP,
    updateProfile,
    logout,
  };

  return <AuthContext.Provider value={val}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}
