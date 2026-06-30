import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function ProfileModal({ isOpen, onClose, forceFill = false }) {
  const { user, updateProfile } = useAuth();
  
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);
  const [streetAddress, setStreetAddress] = useState("");
  const [buildingName, setBuildingName] = useState("");
  const [squareFootage, setSquareFootage] = useState("");
  const [voicePreference, setVoicePreference] = useState([]);
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Pre-fill user data
  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "");
      setLastName(user.lastName || "");
      setPhone(user.phone || "");
      setEmail(user.email || "");
      setProfilePicture(user.profilePicture || null);
      setStreetAddress(user.streetAddress || "");
      setBuildingName(user.buildingName || "");
      setSquareFootage(user.squareFootage ? user.squareFootage.toString() : "");
      setVoicePreference(user.voiceAssistantPreference || []);
    }
  }, [user, isOpen]);

  if (!isOpen) return null;

  const assistantsList = ["Apple Siri", "Google Assistant", "Amazon Alexa"];

  const handleVoiceChange = (assistant) => {
    if (voicePreference.includes(assistant)) {
      setVoicePreference(voicePreference.filter((item) => item !== assistant));
    } else {
      setVoicePreference([...voicePreference, assistant]);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setError("");
    if (file) {
      if (file.size > 800 * 1024) {
        setError("Profile picture must be smaller than 800KB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicture(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    // Form validations
    if (!firstName.trim() || !lastName.trim() || !streetAddress.trim() || !buildingName.trim()) {
      setError("First name, Last name, Street address, and Building name are required.");
      setLoading(false);
      return;
    }

    const payload = {
      firstName,
      lastName,
      phone,
      email,
      profilePicture,
      streetAddress,
      buildingName,
      squareFootage: squareFootage.trim() ? parseFloat(squareFootage) : null,
      voiceAssistantPreference: voicePreference,
    };

    try {
      await updateProfile(payload);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    } catch (err) {
      setError(err.message || "Failed to save profile changes");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
      {/* Click outside to close (disabled if forceFill is active for new registration) */}
      <div className="absolute inset-0" onClick={forceFill ? undefined : onClose} />

      {/* Modal Box */}
      <div className="relative w-full max-w-lg border border-white/10 rounded-xl bg-gradient-to-b from-neutral-900 to-neutral-950 p-6 md:p-8 shadow-2xl text-left overflow-hidden z-10 my-8 animate-slide-up">
        {/* Glow Top Line */}
        <div className="absolute top-0 inset-x-0 h-[5px] bg-gradient-to-r from-warm-2 via-brand-orange to-warm-2" />
        
        {/* Close button (hidden if force-filling new registration profile) */}
        {!forceFill && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-neutral-400 hover:text-white text-lg font-bold p-1 cursor-pointer"
            aria-label="Close profile modal"
          >
            &times;
          </button>
        )}

        <h2 className="font-serif text-2xl font-bold text-white mb-2">
          {forceFill ? "Complete Your Registration" : "User Profile Settings"}
        </h2>
        <p className="text-xs text-neutral-400 mb-6">
          {forceFill 
            ? "Please fill out your setup details to complete your IMNEXT profile." 
            : "Review and update your smart home integration preferences below."}
        </p>

        {/* Error notification */}
        {error && (
          <div className="bg-red-950/45 border border-red-500/30 rounded-lg p-3.5 mb-5 text-red-200 text-xs font-semibold">
            {error}
          </div>
        )}

        {/* Success notification */}
        {success && (
          <div className="bg-green-950/45 border border-green-500/30 rounded-lg p-3.5 mb-5 text-green-200 text-xs font-semibold">
            ✓ Profile saved successfully!
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
          {/* Avatar upload */}
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 mb-2">
            <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-brand-orange bg-neutral-800 flex items-center justify-center text-2xl">
              {profilePicture ? (
                <img src={profilePicture} alt="Avatar preview" className="w-full h-full object-cover" />
              ) : (
                "👤"
              )}
            </div>
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-neutral-400 mb-1">
                Profile Picture (Optional)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="text-xs text-neutral-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-black file:bg-white/10 file:text-white hover:file:bg-white/20 file:cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-neutral-400 mb-1.5">
                First Name *
              </label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full bg-white/95 border border-neutral-700 rounded-lg px-3.5 py-2 text-sm font-semibold text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-neutral-400 mb-1.5">
                Last Name *
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full bg-white/95 border border-neutral-700 rounded-lg px-3.5 py-2 text-sm font-semibold text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-neutral-400 mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={user?.phone !== ""} // Readonly if signed in with phone
                placeholder="+1 (555) 555-1234"
                className="w-full bg-white/90 border border-neutral-700 rounded-lg px-3.5 py-2 text-sm font-semibold text-neutral-900 focus:outline-none disabled:bg-neutral-800 disabled:text-neutral-400 disabled:border-white/5"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-neutral-400 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={user?.email !== ""} // Readonly if signed in with email link
                placeholder="email@example.com"
                className="w-full bg-white/90 border border-neutral-700 rounded-lg px-3.5 py-2 text-sm font-semibold text-neutral-900 focus:outline-none disabled:bg-neutral-800 disabled:text-neutral-400 disabled:border-white/5"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-neutral-400 mb-1.5">
                Street Address *
              </label>
              <input
                type="text"
                required
                placeholder="123 Apple way"
                value={streetAddress}
                onChange={(e) => setStreetAddress(e.target.value)}
                className="w-full bg-white/95 border border-neutral-700 rounded-lg px-3.5 py-2 text-sm font-semibold text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
              />
            </div>
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wide text-neutral-400 mb-1.5">
                Name of Building *
              </label>
              <input
                type="text"
                required
                placeholder="Residences / Private House"
                value={buildingName}
                onChange={(e) => setBuildingName(e.target.value)}
                className="w-full bg-white/95 border border-neutral-700 rounded-lg px-3.5 py-2 text-sm font-semibold text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wide text-neutral-400 mb-1.5">
              Square Footage (Optional)
            </label>
            <input
              type="number"
              placeholder="e.g. 1500"
              value={squareFootage}
              onChange={(e) => setSquareFootage(e.target.value)}
              className="w-full bg-white/95 border border-neutral-700 rounded-lg px-3.5 py-2 text-sm font-semibold text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
          </div>

          <div>
            <span className="block text-xs font-extrabold uppercase tracking-wide text-neutral-400 mb-2">
              Voice Assistant Preference (Select all that apply)
            </span>
            <div className="grid grid-cols-3 gap-2 bg-white/5 p-3.5 rounded-lg border border-white/5">
              {assistantsList.map((assistant) => {
                const checked = voicePreference.includes(assistant);
                return (
                  <label key={assistant} className="flex items-center gap-2 text-xs font-bold text-white cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleVoiceChange(assistant)}
                      className="rounded border-neutral-700 text-brand-orange focus:ring-brand-orange w-4 h-4 cursor-pointer"
                    />
                    {assistant.replace("Apple ", "").replace("Google ", "").replace("Amazon ", "")}
                  </label>
                );
              })}
            </div>
          </div>

          <div className="pt-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gradient-to-r from-brand-orange to-orange-deep px-5 text-sm font-black text-white hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            >
              {loading ? "Saving Profile..." : "Save Profile Details"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
