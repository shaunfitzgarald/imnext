import { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";

export default function Header({ onOpenAuth, onOpenProfile }) {
  const { user, logout } = useAuth();
  const [activeSection, setActiveSection] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const sections = ["experience", "products", "process", "schedule"];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems = [
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Products", href: "#products", id: "products" },
    { label: "Process", href: "#process", id: "process" },
    { label: "Schedule", href: "#schedule", id: "schedule" },
  ];

  return (
    <header className="fixed top-[10px] md:top-[18px] left-1/2 -translate-x-1/2 z-40 flex items-center justify-between w-[calc(100%-20px)] max-w-[1180px] border border-white/25 rounded-xl bg-neutral-900/80 backdrop-blur-md px-4 py-2.5 shadow-xl transition-all duration-300">
      {/* Brand logo */}
      <a href="/" className="flex items-center gap-2 group" aria-label="IMNEXT Smart Home LLC home">
        <img
          className="rounded-lg object-cover w-[34px] h-[34px] border border-white/10 group-hover:scale-105 transition-transform duration-200"
          src="/logo.jpg"
          alt="IMNEXT Smart Home logo"
        />
        <span className="font-bold text-white text-sm tracking-wider uppercase hidden sm:inline-block">
          Imnext
        </span>
      </a>

      {/* Main Navigation (Desktop) */}
      <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className={`text-[0.82rem] font-bold tracking-wide transition-colors duration-200 ${
              activeSection === item.id ? "text-white" : "text-neutral-400 hover:text-white"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Authentication controls */}
      <div className="flex items-center gap-3">
        {/* Mobile Navigation inline (without payments) */}
        <nav className="flex md:hidden items-center gap-3 text-[0.76rem] font-bold text-neutral-300">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`hover:text-white transition-colors py-1 ${
                activeSection === item.id ? "text-white font-extrabold underline decoration-brand-orange underline-offset-4" : ""
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Auth status block */}
        {user ? (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 rounded-full overflow-hidden border border-brand-orange bg-neutral-800 p-0.5 hover:ring-2 hover:ring-brand-orange transition-all cursor-pointer w-8 h-8"
              aria-label="User menu"
            >
              {user.profilePicture ? (
                <img src={user.profilePicture} alt="Avatar" className="w-full h-full object-cover rounded-full" />
              ) : (
                <span className="w-full h-full flex items-center justify-center text-xs text-white">👤</span>
              )}
            </button>
            
            {/* User Dropdown */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2.5 w-48 border border-white/10 rounded-lg bg-neutral-950 shadow-2xl py-1 z-50 text-left overflow-hidden animate-slide-up">
                <div className="px-4 py-2 border-b border-white/5 bg-white/2">
                  <p className="text-xs font-black text-warm-2 uppercase tracking-wide truncate">
                    {user.firstName ? `${user.firstName} ${user.lastName}` : "Authenticated User"}
                  </p>
                  <p className="text-[10px] text-neutral-400 truncate">
                    {user.email || user.phone}
                  </p>
                </div>
                <button
                  onClick={() => { onOpenProfile(); setDropdownOpen(false); }}
                  className="w-full text-left px-4 py-2 text-xs font-bold text-neutral-300 hover:bg-brand-orange hover:text-white transition-colors cursor-pointer"
                >
                  Edit Profile Settings
                </button>
                <button
                  onClick={() => { logout(); setDropdownOpen(false); }}
                  className="w-full text-left px-4 py-2 text-xs font-bold text-neutral-300 hover:bg-brand-orange hover:text-white transition-colors border-t border-white/5 cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={onOpenAuth}
            className="inline-flex min-h-[36px] md:min-h-[40px] items-center justify-center rounded-lg bg-white px-4 md:px-5 text-xs md:text-sm font-extrabold text-neutral-900 shadow-md hover:bg-neutral-100 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
}
