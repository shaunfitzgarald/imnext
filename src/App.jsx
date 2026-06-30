import { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import SparkleCursor from "./components/SparkleCursor";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Products from "./components/Products";
import Process from "./components/Process";
import Schedule from "./components/Schedule";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";
import ProfileModal from "./components/ProfileModal";

function MainLayout() {
  const { verifyEmailLink } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [forceFill, setForceFill] = useState(false);

  // Catch and verify magic email link login on page mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const email = params.get("email");

    if (token && email) {
      // Clear URL params immediately for clean visual routing
      window.history.replaceState({}, document.title, window.location.pathname);
      
      async function handleEmailLinkVerify() {
        try {
          const isNew = await verifyEmailLink(email, token);
          if (isNew) {
            setForceFill(true);
            setProfileOpen(true);
          }
        } catch (error) {
          console.error("Magic link verification failed:", error);
          alert("The magic sign-in link is expired, invalid, or already used.");
        }
      }
      handleEmailLinkVerify();
    }
  }, [verifyEmailLink]);

  return (
    <>
      <SparkleCursor />
      <Header
        onOpenAuth={() => setAuthOpen(true)}
        onOpenProfile={() => {
          setForceFill(false);
          setProfileOpen(true);
        }}
      />
      <main className="w-full">
        <Hero />
        <Experience />
        <Products />
        <Process />
        <Schedule />
        <Contact />
      </main>
      <Footer />

      {/* Authentication Modal Popup */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onRegisterRequired={() => {
          setForceFill(true);
          setProfileOpen(true);
        }}
      />

      {/* User Profile Registration / Settings Modal */}
      <ProfileModal
        isOpen={profileOpen}
        onClose={() => {
          setProfileOpen(false);
          setForceFill(false);
        }}
        forceFill={forceFill}
      />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <MainLayout />
    </AuthProvider>
  );
}

export default App;
