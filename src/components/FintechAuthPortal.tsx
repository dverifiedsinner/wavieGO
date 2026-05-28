import React, { useState } from "react";
import {
  Phone,
  Lock,
  User,
  Mail,
  Calendar,
  MapPin,
  Home,
  CheckCircle2,
  Camera,
  ShieldCheck,
  Key,
  Check,
  ArrowRight,
  Fingerprint,
  Smile,
  ShieldAlert,
  HelpCircle,
  Eye,
  EyeOff
} from "lucide-react";

interface FintechAuthPortalProps {
  authView: "login" | "register";
  setAuthView: (view: "login" | "register") => void;
  regStep: "phone" | "otp" | "profile" | "kyc" | "under_review" | "pending_face" | "completed";
  setRegStep: (step: any) => void;
  regPhone: string;
  setRegPhone: (val: string) => void;
  regInputOtp: string;
  setRegInputOtp: (val: string) => void;
  regActualOtpFlushed: string;
  regForm: any;
  setRegForm: (form: any) => void;
  regKycType: "BVN" | "NIN";
  setRegKycType: (val: "BVN" | "NIN") => void;
  regKycValue: string;
  setRegKycValue: (val: string) => void;
  handleRegisterPhone: (e: React.FormEvent) => void;
  handleRegisterOTP: (e: React.FormEvent) => void;
  handleRegisterProfile: (e: React.FormEvent) => void;
  handleRegisterKYC: (e: React.FormEvent) => void;
  
  // Login
  loginEmail: string;
  setLoginEmail: (val: string) => void;
  loginPassword: string;
  setLoginPassword: (val: string) => void;
  loginVerifyFactor: "none" | "choose_method" | "sms_otp" | "mail_otp" | "face_biometric";
  setLoginVerifyFactor: (val: any) => void;
  handleLoginSubmit: (e: React.FormEvent) => void;
  handleRequestLoginOTP: (method: "sms" | "mail") => void;
  loginOtpInput: string;
  setLoginOtpInput: (val: string) => void;
  handleVerifyLoginOtp: (e: React.FormEvent) => void;
  handleLoginFaceBiometricVerify: (simulateMatch: boolean) => void;
  isCameraActive: boolean;
  cameraScanProgress: number;
  loginSentOtp: string;
}

export default function FintechAuthPortal({
  authView,
  setAuthView,
  regStep,
  setRegStep,
  regPhone,
  setRegPhone,
  regInputOtp,
  setRegInputOtp,
  regActualOtpFlushed,
  regForm,
  setRegForm,
  regKycType,
  setRegKycType,
  regKycValue,
  setRegKycValue,
  handleRegisterPhone,
  handleRegisterOTP,
  handleRegisterProfile,
  handleRegisterKYC,
  
  // Login
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  loginVerifyFactor,
  setLoginVerifyFactor,
  handleLoginSubmit,
  handleRequestLoginOTP,
  loginOtpInput,
  setLoginOtpInput,
  handleVerifyLoginOtp,
  handleLoginFaceBiometricVerify,
  isCameraActive,
  cameraScanProgress,
  loginSentOtp
}: FintechAuthPortalProps) {
  const [showPassword, setShowPassword] = useState(false);

  // Suggested states / lists for Nigerian states and regions
  const nigerianStates = [
    "Lagos", "Abuja FCT", "Rivers", "Oyo", "Kano", "Kaduna", "Enugu", "Delta", "Anambra", "Edo", "Ogun"
  ];

  return (
    <div className="w-full max-w-4xl min-h-[580px] bg-[#0b141a]/95 rounded-3xl overflow-hidden border border-emerald-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col md:flex-row perspective-1000 animate-scaleUp">
      {/* LEFT SIDEBAR PANEL: branding information */}
      <div className="w-full md:w-5/12 bg-gradient-to-br from-[#0c201a] via-[#091512] to-[#040807] p-8 flex flex-col justify-between border-r border-[#122e25] relative">
        {/* Abstract 3D matrix lights */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent pointer-events-none"></div>
        <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-[#128C7E]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-tr from-[#02c39a] to-[#028090] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-[0_0_15px_rgba(2,195,154,0.4)] border border-teal-500/20">
              W
            </div>
            <div>
              <span className="font-extrabold text-white text-lg tracking-tight block leading-tight">WavieBank</span>
              <span className="text-[9.5px] text-[#02c39a] font-mono font-bold tracking-widest uppercase block mt-0.5">3D Digital Core</span>
            </div>
          </div>

          <div className="space-y-6 mt-8">
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-100 leading-tight">
              Nigeria's Leading <span className="text-[#02c39a]">AI conversational</span> banking portal.
            </h1>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Interact with your finances safely via conversational WhatsApp bots, instant Virtual Dollar accounts, smart crypto swaps, and real-time auditable ledger technology.
            </p>
          </div>
        </div>

        {/* Feature Checkmarks */}
        <div className="mt-8 space-y-3.5 select-none hidden md:block">
          <div className="flex items-center gap-2.5 text-xs text-slate-300">
            <div className="w-5 h-5 rounded-full bg-[#128C7E]/20 flex items-center justify-center text-[#02c39a]">
              <Check className="w-3 h-3" />
            </div>
            <span>Verified 11-digit BVN / NIN KYC matches</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-slate-300">
            <div className="w-5 h-5 rounded-full bg-[#128C7E]/20 flex items-center justify-center text-[#02c39a]">
              <Check className="w-3 h-3" />
            </div>
            <span>Fast Biometric Facial verification</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-slate-300">
            <div className="w-5 h-5 rounded-full bg-[#128C7E]/20 flex items-center justify-center text-[#02c39a]">
              <Check className="w-3 h-3" />
            </div>
            <span>Multi-factor Secure Login options</span>
          </div>
        </div>

        <div className="mt-8 border-t border-[#1a382f]/60 pt-4 text-[10px] text-slate-550 font-mono flex justify-between">
          <span>SECURE GATEWAY v3.1</span>
          <span>● ONLINE</span>
        </div>
      </div>

      {/* RIGHT WORK AREA PANEL: Handles multi-forms dynamically */}
      <div className="flex-1 p-8 bg-[#0a1014] flex flex-col justify-center relative min-h-[460px]">
        {/* Toggle options between Sign In and Sign Up - Only visible when not in active nested step */}
        {loginVerifyFactor === "none" && regStep !== "otp" && regStep !== "profile" && regStep !== "kyc" && (
          <div className="absolute top-8 right-8 flex bg-[#12221b] p-1 rounded-xl border border-emerald-500/10">
            <button
              onClick={() => setAuthView("login")}
              className={`px-4.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                authView === "login" ? "bg-emerald-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Log In
            </button>
            <button
              onClick={() => {
                setAuthView("register");
                setRegStep("phone");
              }}
              className={`px-4.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                authView === "register" ? "bg-emerald-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Sign Up
            </button>
          </div>
        )}

        {/* ========================================================= */}
        {/*                          REGISTER FLOW                    */}
        {/* ========================================================= */}
        {authView === "register" && (
          <div className="space-y-6 mt-4">
            {/* Steps Progress Header Indicator */}
            <div className="flex items-center justify-between pb-4 border-b border-[#12221b]/80">
              <div>
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest font-mono">
                  STEP {regStep === "phone" ? "1 OF 3" : regStep === "otp" ? "1 OF 3 (Verify)" : regStep === "profile" ? "2 OF 3" : "3 OF 3"}
                </span>
                <h2 className="text-xl font-extrabold text-slate-100 tracking-tight">
                  {regStep === "phone" && "Setup secure phone connection"}
                  {regStep === "otp" && "Enter verification code"}
                  {regStep === "profile" && "Register profile details"}
                  {regStep === "kyc" && "Regulatory Identity Match"}
                </h2>
              </div>
              
              {/* Visual Step Pills */}
              <div className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${regStep === "phone" || regStep === "otp" ? "bg-emerald-500" : "bg-emerald-500/30"}`}></span>
                <span className={`w-2.5 h-2.5 rounded-full ${regStep === "profile" ? "bg-emerald-500" : "bg-emerald-500/30"}`}></span>
                <span className={`w-2.5 h-2.5 rounded-full ${regStep === "kyc" ? "bg-emerald-500" : "bg-[#12221b]"}`}></span>
              </div>
            </div>

            {/* STEP 1A: REGISTER PHONE NUMBER */}
            {regStep === "phone" && (
              <form onSubmit={handleRegisterPhone} className="space-y-4">
                <p className="text-xs text-slate-400 leading-normal">
                  To register a new secure Wavie account, you must connect a valid telephone line. We will transmit a temporary verification PIN via simulated SMS.
                </p>

                <div className="space-y-1.5">
                  <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-widest font-mono">WhatsApp Connected Phone</label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-slate-500 font-semibold text-sm font-mono">+234</span>
                    <input
                      type="tel"
                      required
                      placeholder="812 345 6789"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value.replace(/\D/g, ""))}
                      className="w-full bg-[#0c1317] border border-slate-800 focus:border-[#02c39a] outline-none rounded-xl py-3.5 pl-16 pr-4 font-mono text-white text-base shadow-inner"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md mt-6 cursor-pointer"
                >
                  Verify Phone Number <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {/* STEP 1B: PHONE OTP VERIFICATION */}
            {regStep === "otp" && (
              <form onSubmit={handleRegisterOTP} className="space-y-4">
                <p className="text-xs text-slate-400 leading-normal">
                  We sent a 6-digit verification code to <span className="text-emerald-400 font-mono font-bold">+{regPhone ? "234" + regPhone : "Your line"}</span>. Please enter the code below to authentication your connection.
                </p>

                <div className="space-y-1.5">
                  <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-widest font-mono block">OTP verification code</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="Enter code (or 123456)"
                    value={regInputOtp}
                    onChange={(e) => setRegInputOtp(e.target.value.replace(/\D/g, ""))}
                    className="w-full bg-[#0c1317] border border-slate-800 focus:border-[#02c39a] outline-none rounded-xl py-4.5 px-6 font-mono text-center text-2xl tracking-[0.5em] text-emerald-400 font-bold shadow-inner"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500 mt-2">
                    <span>Didn't get code?</span>
                    <button
                      type="button"
                      onClick={() => alert(`Your demonstration code is: ${regActualOtpFlushed || "123456"}`)}
                      className="text-[#02c39a] font-bold hover:underline"
                    >
                      Show Simulated OTP
                    </button>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setRegStep("phone")}
                    className="w-1/3 border border-slate-800 hover:bg-slate-900 text-slate-300 py-3.5 rounded-xl text-xs font-bold transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                  >
                    Confirm & Continue <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: PROFILE DATA PARAMS */}
            {regStep === "profile" && (
              <form onSubmit={handleRegisterProfile} className="space-y-4 max-h-[440px] overflow-y-auto scrollbar-none pr-1">
                <p className="text-xs text-slate-400">
                  Please specify your correct identification information. This structured data parameter is mandatory under Nigeria central compliance regulations.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider font-mono">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        required
                        placeholder="Tunde Williams"
                        value={regForm.name}
                        onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                        className="w-full bg-[#0c1317] border border-slate-850 focus:border-[#02c39a] outline-none rounded-xl py-3 pl-10 pr-4 text-xs text-white"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider font-mono">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                      <input
                        type="email"
                        required
                        placeholder="tunde.w@mail.ng"
                        value={regForm.email}
                        onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                        className="w-full bg-[#0c1317] border border-slate-850 focus:border-[#02c39a] outline-none rounded-xl py-3 pl-10 pr-4 text-xs text-white"
                      />
                    </div>
                  </div>

                  {/* DOB */}
                  <div className="space-y-1">
                    <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider font-mono">Date of Birth</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                      <input
                        type="date"
                        required
                        value={regForm.dob}
                        onChange={(e) => setRegForm({ ...regForm, dob: e.target.value })}
                        className="w-full bg-[#0c1317] border border-slate-850 focus:border-[#02c39a] outline-none rounded-xl py-3 pl-10 pr-4 text-xs text-slate-300 font-mono"
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1">
                    <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider font-mono">Create Secure Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="••••••••"
                        value={regForm.password}
                        onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                        className="w-full bg-[#0c1317] border border-slate-850 focus:border-[#02c39a] outline-none rounded-xl py-3 pl-10 pr-10 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3.5 text-slate-500 hover:text-slate-300"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* State */}
                  <div className="space-y-1">
                    <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider font-mono">State of Residence</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                      <select
                        required
                        value={regForm.state}
                        onChange={(e) => setRegForm({ ...regForm, state: e.target.value })}
                        className="w-full bg-[#0c1317] border border-slate-850 focus:border-[#02c39a] outline-none rounded-xl py-3 pl-10 pr-4 text-xs text-slate-300 cursor-pointer"
                      >
                        <option value="">Select State</option>
                        {nigerianStates.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* LGA */}
                  <div className="space-y-1">
                    <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider font-mono">Local Gov. Area (LGA)</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ikeja, Eti-Osa"
                        value={regForm.lga}
                        onChange={(e) => setRegForm({ ...regForm, lga: e.target.value })}
                        className="w-full bg-[#0c1317] border border-slate-850 focus:border-[#02c39a] outline-none rounded-xl py-3 pl-10 pr-4 text-xs text-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="space-y-1">
                  <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider font-mono">Residential Address</label>
                  <div className="relative">
                    <Home className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. 21, Joel Ogunnaike Street, G.R.A."
                      value={regForm.address}
                      onChange={(e) => setRegForm({ ...regForm, address: e.target.value })}
                      className="w-full bg-[#0c1317] border border-slate-850 focus:border-[#02c39a] outline-none rounded-xl py-3 pl-10 pr-4 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setRegStep("otp")}
                    className="w-1/4 border border-slate-800 hover:bg-slate-900 text-slate-300 py-3 rounded-xl text-xs font-bold transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                  >
                    Continue to Identity KYC <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* STEP 3: KYC IDENTIFICATION CODE INFO */}
            {regStep === "kyc" && (
              <form onSubmit={handleRegisterKYC} className="space-y-5">
                <p className="text-xs text-slate-400">
                  Select your regulatory identifier type to finalize your account profile creation. All transactions are routed through active security ledgers.
                </p>

                <div className="space-y-4">
                  {/* Selector options */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRegKycType("BVN")}
                      className={`p-4 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        regKycType === "BVN"
                          ? "border-emerald-500 bg-emerald-500/10 text-emerald-300"
                          : "border-slate-850 text-slate-400 hover:border-slate-700"
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Bank Verification (BVN)
                    </button>
                    <button
                      type="button"
                      onClick={() => setRegKycType("NIN")}
                      className={`p-4 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        regKycType === "NIN"
                          ? "border-emerald-500 bg-emerald-500/10 text-emerald-300"
                          : "border-slate-850 text-slate-400 hover:border-slate-700"
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4" />
                      National Identity (NIN)
                    </button>
                  </div>

                  {/* Code input */}
                  <div className="space-y-1.5">
                    <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
                      Enter your 11-Digit {regKycType} Code
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={11}
                      placeholder={regKycType === "BVN" ? "e.g. 22295840291" : "e.g. 50493821049"}
                      value={regKycValue}
                      onChange={(e) => setRegKycValue(e.target.value.replace(/\D/g, ""))}
                      className="w-full bg-[#0c1317] border border-slate-800 focus:border-[#02c39a] outline-none rounded-xl py-3.5 px-4 font-mono text-white text-sm shadow-inner tracking-wider"
                    />
                  </div>

                  <div className="p-3 bg-amber-500/10 border border-amber-500/15 rounded-xl text-[11px] text-amber-300 flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Regulatory Compliance Hold Notice</p>
                      <p className="mt-0.5 opacity-85">
                        Upon submission, your account profile is created immediately. However, your routing pipelines are placed **Under Review** by compliance units. Face capture biometrics are triggered immediately once approved.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setRegStep("profile")}
                    className="w-1/4 border border-slate-800 hover:bg-slate-900 text-slate-300 py-3 rounded-xl text-xs font-bold transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-[#128C7E] hover:bg-[#075E54] text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                  >
                    Submit Registration Profile <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/*                          LOGIN FLOW                       */}
        {/* ========================================================= */}
        {authView === "login" && (
          <div className="space-y-6">
            {/* STAGE A: IDENTIFICATION INPUT */}
            {loginVerifyFactor === "none" && (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <h2 className="text-xl font-black text-slate-100 tracking-tight">Secure Account Log In</h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Access your secure Wavie portfolio balances and AI assistant modules.
                  </p>
                </div>

                {/* Email field */}
                <div className="space-y-1.5">
                  <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-widest font-mono">Email Address / Email Code</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 w-4.5 h-4.5 text-slate-500" />
                    <input
                      type="email"
                      required
                      placeholder="tunde.w@devmail.ng"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full bg-[#0c1317] border border-slate-800 focus:border-[#02c39a] outline-none rounded-xl py-3.5 pl-11 pr-4 text-sm text-white"
                    />
                  </div>
                </div>

                {/* Password field */}
                <div className="space-y-1.5">
                  <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-widest font-mono">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3.5 w-4.5 h-4.5 text-slate-500" />
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="••••••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full bg-[#0c1317] border border-slate-800 focus:border-[#02c39a] outline-none rounded-xl py-3.5 pl-11 pr-10 text-sm text-white font-mono"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3.5 text-slate-500 hover:text-slate-300"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#128C7E] hover:bg-[#075E54] text-white font-extrabold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all mt-6 shadow-md cursor-pointer"
                >
                  Authorize Password <ArrowRight className="w-4 h-4" />
                </button>

                <div className="p-3 bg-slate-500/5 rounded-xl text-[10px] text-slate-500 text-center leading-normal">
                  <p>Demo Admin bypass password: <span className="text-emerald-400 font-mono">password123</span> with email <span className="text-emerald-400 font-mono">tunde.w@devmail.ng</span></p>
                </div>
              </form>
            )}

            {/* STAGE B: CHOOSE METHOD FOR 2ND FACTOR */}
            {loginVerifyFactor === "choose_method" && (
              <div className="space-y-5 text-slate-200">
                <div className="pb-3 border-b border-[#12221b]">
                  <h2 className="text-lg font-black text-slate-100 tracking-tight">Identity Verification Required</h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Choose one of the 3 regulatory options to finalize your secure logins handshake:
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Option 1: SMS OTP code */}
                  <button
                    onClick={() => handleRequestLoginOTP("sms")}
                    className="w-full text-left p-4 rounded-xl border border-slate-850 bg-[#0c1317] hover:border-emerald-500/20 hover:bg-emerald-500/5 flex items-center gap-4 transition-all group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-[#02c39a] shrink-0 group-hover:scale-105 transition-transform">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-slate-200 uppercase tracking-wide">1. Verify by phone OTP</span>
                      <span className="block text-[10px] text-slate-400 mt-0.5 leading-snug">
                        Simulate a SMS push authorization to your profile line (+234 ******89)
                      </span>
                    </div>
                  </button>

                  {/* Option 2: Email OTP code */}
                  <button
                    onClick={() => handleRequestLoginOTP("mail")}
                    className="w-full text-left p-4 rounded-xl border border-slate-850 bg-[#0c1317] hover:border-emerald-500/20 hover:bg-emerald-500/5 flex items-center gap-4 transition-all group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 shrink-0 group-hover:scale-105 transition-transform">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-slate-200 uppercase tracking-wide">2. Verify by email OTP</span>
                      <span className="block text-[10px] text-slate-400 mt-0.5 leading-snug">
                        Simulate sending a secure verification key to your inbox
                      </span>
                    </div>
                  </button>

                  {/* Option 3: Face capturing */}
                  <button
                    onClick={() => setLoginVerifyFactor("face_biometric")}
                    className="w-full text-left p-4 rounded-xl border border-slate-850 bg-[#0c1317] hover:border-emerald-500/20 hover:bg-emerald-500/5 flex items-center gap-4 transition-all group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0 group-hover:scale-105 transition-transform">
                      <Camera className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-slate-200 uppercase tracking-wide">3. Verify by face CAPTURE biometric</span>
                      <span className="block text-[10px] text-slate-400 mt-0.5 leading-snug">
                        Use facial signature comparison to verify physical identity instantly
                      </span>
                    </div>
                  </button>
                </div>

                <button
                  onClick={() => setLoginVerifyFactor("none")}
                  className="w-full text-center text-slate-400 hover:text-slate-200 text-xs font-bold mt-4 block"
                >
                  Cancel and Back
                </button>
              </div>
            )}

            {/* STAGE C: INPUT TEXT OTP FOR LOGIN */}
            {(loginVerifyFactor === "sms_otp" || loginVerifyFactor === "mail_otp") && (
              <form onSubmit={handleVerifyLoginOtp} className="space-y-4">
                <div>
                  <h2 className="text-lg font-black text-slate-100 tracking-tight">
                    {loginVerifyFactor === "sms_otp" ? "SMS Phone Key Validation" : "Email Message Code Validation"}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Please key in the 6-digit confirmation key issued to authorize your session.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10.5px] font-bold text-slate-400 uppercase tracking-widest font-mono">6-Digit verification OTP</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="e.g. 503921 (or 123456)"
                    value={loginOtpInput}
                    onChange={(e) => setLoginOtpInput(e.target.value.replace(/\D/g, ""))}
                    className="w-full bg-[#0c1317] border border-slate-850 focus:border-[#02c39a] outline-none rounded-xl py-4 px-6 text-center text-2xl tracking-[0.5em] text-emerald-400 font-bold font-mono"
                  />
                  <div className="flex justify-between items-center mt-3 text-[11px] text-slate-500">
                    <span>Demo Key issued:</span>
                    <button
                      type="button"
                      onClick={() => alert(`Your demonstration login code is ${loginSentOtp || "123456"}`)}
                      className="text-emerald-400 font-bold hover:underline"
                    >
                      Show OTP code again
                    </button>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setLoginVerifyFactor("choose_method")}
                    className="w-1/3 border border-slate-800 hover:bg-slate-900 text-slate-300 py-3.5 rounded-xl text-xs font-bold transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                  >
                    Authorize OTP & Access <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* STAGE D: EYE / CAMERA PORTAL FOR FACE SCANNING VERIFICATION */}
            {loginVerifyFactor === "face_biometric" && (
              <div className="space-y-5 text-center text-slate-200">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-100 tracking-tight">Biometric Facial Authorization</h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Validates real-time biometric metrics against registered image record signatures.
                  </p>
                </div>

                <div className="max-w-[280px] mx-auto bg-[#0c1317] border-2 border-emerald-500/25 rounded-2xl p-5 relative overflow-hidden transition-all duration-300 group">
                  {isCameraActive ? (
                    <div className="aspect-square bg-slate-950 rounded-xl relative overflow-hidden ring-4 ring-emerald-500/30 flex flex-col items-center justify-center">
                      {/* Interactive Laser Scanning Hologram Line */}
                      <div
                        className="w-full h-1 bg-emerald-400 absolute left-0 right-0 shadow-[0_0_15px_#10b981] animate-pulse pointer-events-none"
                        style={{ top: `${cameraScanProgress}%`, transition: "top 0.15s ease" }}
                      ></div>
                      
                      <Smile className="w-16 h-16 text-emerald-400 opacity-30 animate-pulse" />
                      
                      <div className="absolute bottom-3 left-0 right-0 text-center">
                        <span className="text-[10px] bg-emerald-500 text-slate-950 font-black px-2 py-0.5 rounded font-mono uppercase tracking-widest">
                          SCAN PROGRESS: {cameraScanProgress}%
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-square bg-[#05090c] rounded-xl flex flex-col items-center justify-center gap-3 border border-slate-850">
                      <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                        <Camera className="w-7 h-7" />
                      </div>
                      <p className="text-[11px] text-slate-400 font-sans tracking-tight px-4 leading-normal">
                        Ready to activate biometric scanning module
                      </p>
                    </div>
                  )}

                  {/* Tiny status ticker */}
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold tracking-widest uppercase">
                      MATRIX_PORT_ON
                    </span>
                  </div>
                </div>

                {!isCameraActive ? (
                  <div className="space-y-3.5 pt-2">
                    {/* Compliance options to mock MATCH or MISMATCH */}
                    <div className="p-3 bg-slate-500/5 rounded-xl text-[10.5px] text-slate-400">
                      <p className="font-bold text-slate-350">Regulatory Scan Simulator Option Selector:</p>
                      <p className="mt-0.5 opacity-80 leading-normal">
                        Choose whether the camera face scan aligns matching registered profiles, or simulates mismatched credentials to verify rejected alerts.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3.5">
                      <button
                        onClick={() => handleLoginFaceBiometricVerify(true)}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-2 rounded-xl text-xs shadow transition-all cursor-pointer hover:scale-102"
                      >
                        ✔ Scan Profile Match
                      </button>
                      <button
                        onClick={() => handleLoginFaceBiometricVerify(false)}
                        className="bg-rose-955 border border-rose-800/20 text-rose-300 font-bold py-3 px-2 rounded-xl text-xs hover:bg-rose-900/40 transition-all cursor-pointer hover:scale-102"
                      >
                        ✖ Scan Profile Mismatch
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">Processing cryptographic biometrics facial node matching...</p>
                )}

                <button
                  type="button"
                  onClick={() => setLoginVerifyFactor("choose_method")}
                  className="text-slate-500 hover:text-slate-300 text-xs font-bold block mx-auto mt-4"
                >
                  Back
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
