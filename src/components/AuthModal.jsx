import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function AuthModal({ isOpen, onClose, onRegisterRequired }) {
  const { sendEmailLink, sendPhoneOTP, verifyPhoneOTP } = useAuth();
  
  const [activeTab, setActiveTab] = useState("email"); // "email" or "phone"
  
  // Email states
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  
  // Phone states
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [phoneLoading, setPhoneLoading] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  
  // General error state
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSendEmailLink = async (e) => {
    e.preventDefault();
    setError("");
    setEmailLoading(true);
    try {
      await sendEmailLink(email);
      setEmailSent(true);
    } catch (err) {
      setError(err.message || "Failed to send link");
    } finally {
      setEmailLoading(false);
    }
  };

  const handleSendPhoneOTP = async (e) => {
    e.preventDefault();
    setError("");
    setPhoneLoading(true);
    try {
      await sendPhoneOTP(phone);
      setOtpSent(true);
    } catch (err) {
      setError(err.message || "Failed to send code");
    } finally {
      setPhoneLoading(false);
    }
  };

  const handleVerifyPhoneOTP = async (e) => {
    e.preventDefault();
    setError("");
    setPhoneLoading(true);
    try {
      const isNew = await verifyPhoneOTP(phone, verificationCode);
      onClose();
      if (isNew) {
        onRegisterRequired(); // Open profile setup modal to fill out required info
      }
    } catch (err) {
      setError(err.message || "Invalid code entered");
    } finally {
      setPhoneLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Box */}
      <div className="relative w-full max-w-md border border-white/10 rounded-xl bg-gradient-to-b from-neutral-900 to-neutral-950 p-7 shadow-2xl text-left overflow-hidden animate-slide-up">
        {/* Glow Line */}
        <div className="absolute top-0 inset-x-0 h-[5px] bg-gradient-to-r from-warm-2 via-brand-orange to-warm-2" />
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white text-lg font-bold p-1 cursor-pointer"
          aria-label="Close modal"
        >
          &times;
        </button>

        <h2 className="font-serif text-2xl font-bold text-white mb-6">
          Sign In to IMNEXT
        </h2>

        {/* Tabs */}
        {!emailSent && !otpSent && (
          <div className="flex border-b border-white/10 mb-6">
            <button
              onClick={() => { setActiveTab("email"); setError(""); }}
              className={`flex-1 pb-3 text-sm font-bold border-b-2 uppercase tracking-wider cursor-pointer ${
                activeTab === "email"
                  ? "border-brand-orange text-white"
                  : "border-transparent text-neutral-400 hover:text-neutral-200"
              }`}
            >
              Email Link
            </button>
            <button
              onClick={() => { setActiveTab("phone"); setError(""); }}
              className={`flex-1 pb-3 text-sm font-bold border-b-2 uppercase tracking-wider cursor-pointer ${
                activeTab === "phone"
                  ? "border-brand-orange text-white"
                  : "border-transparent text-neutral-400 hover:text-neutral-200"
              }`}
            >
              Phone SMS
            </button>
          </div>
        )}

        {/* Error message */}
        {error && (
          <div className="bg-red-950/45 border border-red-500/30 rounded-lg p-3.5 mb-5 text-red-200 text-xs font-semibold">
            {error}
          </div>
        )}

        {/* Email Magic Link Form */}
        {activeTab === "email" && (
          <div>
            {!emailSent ? (
              <form onSubmit={handleSendEmailLink} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-xs font-extrabold uppercase tracking-wide text-neutral-400 mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/95 border border-neutral-700 rounded-lg px-4 py-2.5 text-sm font-semibold text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  />
                </div>
                <button
                  type="submit"
                  disabled={emailLoading}
                  className="w-full inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gradient-to-r from-brand-orange to-orange-deep px-5 text-sm font-black text-white hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                >
                  {emailLoading ? "Sending Link..." : "Send Magic Sign-In Link"}
                </button>
              </form>
            ) : (
              <div className="text-center py-4 space-y-4">
                <div className="w-12 h-12 bg-brand-orange/20 border border-brand-orange/30 rounded-full flex items-center justify-center mx-auto text-xl">
                  ✉️
                </div>
                <h3 className="text-white font-bold text-lg">Check Your Email</h3>
                <p className="text-neutral-400 text-sm leading-relaxed text-pretty">
                  We've sent a secure passwordless login link to <strong className="text-white">{email}</strong>. 
                  Click the link in the email to log in automatically.
                </p>
                <div className="bg-neutral-900/60 border border-white/5 rounded-lg p-3 text-[11px] text-warm-2">
                  ℹ️ <strong>Developer Sandbox Notice:</strong> During local testing, check your Vapor backend console log output to copy/paste the generated magic login URL!
                </div>
                <button
                  onClick={() => { setEmailSent(false); setError(""); }}
                  className="text-xs font-bold text-neutral-400 hover:text-white underline underline-offset-2 cursor-pointer mt-4"
                >
                  Change Email Address
                </button>
              </div>
            )}
          </div>
        )}

        {/* Phone OTP Verification Form */}
        {activeTab === "phone" && (
          <div>
            {!otpSent ? (
              <form onSubmit={handleSendPhoneOTP} className="space-y-4">
                <div>
                  <label htmlFor="phone" className="block text-xs font-extrabold uppercase tracking-wide text-neutral-400 mb-2">
                    Mobile Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="+1 (555) 555-1234"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white/95 border border-neutral-700 rounded-lg px-4 py-2.5 text-sm font-semibold text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  />
                  <p className="mt-2 text-[10px] text-neutral-400 leading-normal">
                    Enter with country code (e.g. +1 for US). An SMS code will be simulated.
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={phoneLoading}
                  className="w-full inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gradient-to-r from-brand-orange to-orange-deep px-5 text-sm font-black text-white hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                >
                  {phoneLoading ? "Sending SMS..." : "Send Verification Code"}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyPhoneOTP} className="space-y-4">
                <div className="text-center mb-4 text-sm text-neutral-300">
                  Code sent to <strong className="text-white">{phone}</strong>. 
                  Check the Vapor server console log to read the code!
                </div>
                <div>
                  <label htmlFor="verificationCode" className="block text-xs font-extrabold uppercase tracking-wide text-neutral-400 mb-2">
                    6-Digit SMS Verification Code
                  </label>
                  <input
                    id="verificationCode"
                    type="text"
                    required
                    maxLength={6}
                    placeholder="123456"
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ""))}
                    className="w-full bg-white/95 border border-neutral-700 rounded-lg px-4 py-2.5 text-center tracking-widest text-lg font-bold text-neutral-900 focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  />
                </div>
                <button
                  type="submit"
                  disabled={phoneLoading}
                  className="w-full inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gradient-to-r from-brand-orange to-orange-deep px-5 text-sm font-black text-white hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                >
                  {phoneLoading ? "Verifying..." : "Verify and Login"}
                </button>
                <div className="text-center mt-3">
                  <button
                    type="button"
                    onClick={() => { setOtpSent(false); setVerificationCode(""); setError(""); }}
                    className="text-xs font-bold text-neutral-400 hover:text-white underline underline-offset-2 cursor-pointer"
                  >
                    Change Phone Number
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
