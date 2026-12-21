import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Mail, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Clock, 
  RefreshCw, 
  Building2, 
  Briefcase, 
  Phone, 
  GraduationCap, 
  AlertCircle,
  KeyRound,
  FileCheck2,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { soundEngine } from '../../utils/soundEngine';
import { isInstitutionalEmail } from '../../utils/cryptoAuth';

interface PhoenixAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToDashboard?: () => void;
}

type AuthTab = 'signin' | 'signup';
type AuthView = 'main' | 'otp_verify' | 'forgot_password';

const MEPCO_DEPARTMENTS = [
  'Department of Mechanical Engineering',
  'Department of Mechatronics Engineering',
  'Department of Electrical & Electronics Engineering',
  'Department of Electronics & Communication Engineering',
  'Department of Computer Science & Engineering',
  'Department of Artificial Intelligence & Data Science',
  'Department of Civil Engineering',
  'Department of Information Technology'
];

const ACADEMIC_YEARS = [
  'Year I (1st Year B.E.)',
  'Year II (2nd Year B.E.)',
  'Year III (3rd Year B.E.)',
  'Year IV (Final Year B.E.)'
];

export const PhoenixAuthModal: React.FC<PhoenixAuthModalProps> = ({ 
  isOpen, 
  onClose,
  onNavigateToDashboard 
}) => {
  const { 
    loginWithCredentials, 
    sendOtp, 
    verifyOtpAndLogin, 
    registerNewUser, 
    resetPasswordWithOtp 
  } = useAuth();

  // Primary Navigation State
  const [activeTab, setActiveTab] = useState<AuthTab>('signin');
  const [activeView, setActiveView] = useState<AuthView>('main');

  // Sign In Form State
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Sign Up Form State
  const [accountType, setAccountType] = useState<'INTERNAL_MEMBER' | 'EXTERNAL_PARTNER'>('INTERNAL_MEMBER');
  const [fullName, setFullName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [department, setDepartment] = useState('Department of Mechanical Engineering');
  const [academicYear, setAcademicYear] = useState('Year II (2nd Year B.E.)');
  const [phone, setPhone] = useState('');
  const [desiredUsername, setDesiredUsername] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  // External Partner specific fields
  const [organizationName, setOrganizationName] = useState('');
  const [designation, setDesignation] = useState('');
  const [purposeOfAccess, setPurposeOfAccess] = useState('');

  // OTP Verification State
  const [otpDigits, setOtpDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [otpTargetEmail, setOtpTargetEmail] = useState('');
  const [otpPurpose, setOtpPurpose] = useState<'register' | 'login' | 'reset_password'>('register');
  const [otpTimer, setOtpTimer] = useState<number>(600); // 10 minutes (600 seconds)
  const [resendCooldown, setResendCooldown] = useState<number>(60);
  const [remainingAttempts, setRemainingAttempts] = useState<number>(5);
  const [dispatchedOtpHint, setDispatchedOtpHint] = useState<string | null>(null);

  // Forgot Password State
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotStep, setForgotStep] = useState<1 | 2 | 3>(1); // 1: Email, 2: OTP, 3: New Password
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);

  // UI / Status State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setActiveView('main');
      setErrorMessage(null);
      setSuccessMessage(null);
      setOtpDigits(['', '', '', '', '', '']);
    }
  }, [isOpen]);

  // 10-Minute Expiry & 60s Resend Cooldown Timers
  useEffect(() => {
    if (activeView !== 'otp_verify') return;
    const interval = setInterval(() => {
      setOtpTimer(prev => (prev > 0 ? prev - 1 : 0));
      setResendCooldown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [activeView]);

  if (!isOpen) return null;

  // Handle Sign In submission
  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!loginIdentifier.trim()) {
      setErrorMessage('Please enter your institutional email, username, or Member ID.');
      return;
    }
    if (!loginPassword) {
      setErrorMessage('Please enter your password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await loginWithCredentials(loginIdentifier, loginPassword, rememberMe);
      if (!res.success) {
        soundEngine.playClick();
        setErrorMessage(res.message);
        setIsSubmitting(false);
        return;
      }

      soundEngine.playSuccess?.();
      setSuccessMessage(res.message);
      setTimeout(() => {
        onClose();
        if (onNavigateToDashboard) {
          onNavigateToDashboard();
        }
      }, 700);
    } catch (err: any) {
      soundEngine.playClick();
      setErrorMessage(err.message || 'Authentication failed. Please verify your credentials.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Registration Step 1 (Trigger OTP)
  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!fullName.trim()) {
      setErrorMessage('Full Legal Name is required.');
      return;
    }

    const cleanEmail = signupEmail.trim().toLowerCase();
    if (!cleanEmail) {
      setErrorMessage('Email address is required.');
      return;
    }

    if (accountType === 'INTERNAL_MEMBER') {
      if (!isInstitutionalEmail(cleanEmail)) {
        setErrorMessage('Internal Collegiate Members must register using their official @mepcoeng.ac.in college email address.');
        return;
      }
      if (!rollNo.trim()) {
        setErrorMessage('College Roll Number (e.g. 24BME012) is mandatory for collegiate verification.');
        return;
      }
    } else {
      if (!organizationName.trim()) {
        setErrorMessage('Organization / Institution name is required for external collaborator access.');
        return;
      }
    }

    if (!signupPassword || signupPassword.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setErrorMessage('Passwords do not match. Please re-enter your password.');
      return;
    }

    setIsSubmitting(true);
    try {
      // Dispatch 6-digit OTP to the email
      const otpRes = await sendOtp(cleanEmail, 'register');
      if (!otpRes.success) {
        setErrorMessage(otpRes.message);
        setIsSubmitting(false);
        return;
      }

      soundEngine.playClick();
      setOtpTargetEmail(cleanEmail);
      setOtpPurpose('register');
      setDispatchedOtpHint(otpRes.otp || null);
      setOtpTimer(600); // 10 minutes
      setResendCooldown(60);
      setRemainingAttempts(5);
      setOtpDigits(['', '', '', '', '', '']);
      setActiveView('otp_verify');
      setSuccessMessage(`A single-use verification code has been dispatched to ${cleanEmail}.`);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to dispatch verification code. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle OTP Input Changes
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newDigits = [...otpDigits];
    newDigits[index] = value.slice(-1);
    setOtpDigits(newDigits);
    setErrorMessage(null);

    // Auto-focus next input
    if (value && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pasted)) {
      const digits = pasted.split('');
      setOtpDigits(digits);
      otpInputRefs.current[5]?.focus();
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    if (resendCooldown > 0) return;
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const res = await sendOtp(otpTargetEmail, otpPurpose);
      if (!res.success) {
        setErrorMessage(res.message);
        return;
      }
      setDispatchedOtpHint(res.otp || null);
      setOtpTimer(600);
      setResendCooldown(60);
      setOtpDigits(['', '', '', '', '', '']);
      soundEngine.playClick();
      setSuccessMessage('A fresh verification code has been dispatched to your email.');
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to resend code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Verify OTP and complete Registration or Login
  const handleVerifyOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const enteredCode = otpDigits.join('');
    if (enteredCode.length !== 6) {
      setErrorMessage('Please enter all 6 digits of the verification code.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      if (otpPurpose === 'register') {
        // Complete account registration in persistent database
        const regRes = await registerNewUser({
          fullName: fullName.trim(),
          email: otpTargetEmail,
          rollNo: accountType === 'INTERNAL_MEMBER' ? rollNo.trim().toUpperCase() : undefined,
          department: accountType === 'INTERNAL_MEMBER' ? department : organizationName.trim(),
          academicYear: accountType === 'INTERNAL_MEMBER' ? academicYear : undefined,
          phone: phone.trim() || undefined,
          username: desiredUsername.trim() || undefined,
          password: signupPassword,
          accountType,
          organizationName: accountType === 'EXTERNAL_PARTNER' ? organizationName.trim() : undefined,
          designation: accountType === 'EXTERNAL_PARTNER' ? designation.trim() : undefined
        });

        if (!regRes.success) {
          setErrorMessage(regRes.message);
          setIsSubmitting(false);
          return;
        }

        soundEngine.playSuccess?.();
        setSuccessMessage(`Account verified! Welcome to Team Phoenix, ${fullName}.`);
        setTimeout(() => {
          onClose();
          if (onNavigateToDashboard) onNavigateToDashboard();
        }, 800);
      } else if (otpPurpose === 'reset_password') {
        // Handled in forgot password step
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Verification failed. Please check the code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Forgot Password: Send OTP
  const handleForgotSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!forgotEmail.trim()) {
      setErrorMessage('Please enter your registered institutional email.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await sendOtp(forgotEmail.trim(), 'reset_password');
      if (!res.success) {
        setErrorMessage(res.message);
        setIsSubmitting(false);
        return;
      }

      setDispatchedOtpHint(res.otp || null);
      setOtpTargetEmail(forgotEmail.trim());
      setOtpPurpose('reset_password');
      setOtpTimer(600);
      setResendCooldown(60);
      setOtpDigits(['', '', '', '', '', '']);
      setForgotStep(2);
      setSuccessMessage(`A password reset code has been sent to ${forgotEmail}.`);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to dispatch reset code.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Forgot Password: Submit New Password
  const handleForgotResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const enteredCode = otpDigits.join('');

    if (enteredCode.length !== 6) {
      setErrorMessage('Please enter the 6-digit verification code.');
      return;
    }
    if (newPassword.length < 8) {
      setErrorMessage('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await resetPasswordWithOtp(otpTargetEmail, enteredCode, newPassword);
      if (!res.success) {
        setErrorMessage(res.message);
        setIsSubmitting(false);
        return;
      }

      soundEngine.playSuccess?.();
      setSuccessMessage('Password reset successfully! You can now sign in with your new credentials.');
      setTimeout(() => {
        setActiveView('main');
        setActiveTab('signin');
        setLoginIdentifier(otpTargetEmail);
        setLoginPassword('');
      }, 1000);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to reset password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Formatter for timer: MM:SS
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const showPortalComingSoon = true;

  if (showPortalComingSoon) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none">
        <div className="relative w-full max-w-lg bg-[#0c0d12] border border-amber-500/35 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          {/* Top Header */}
          <div className="px-6 py-5 border-b border-neutral-800/80 bg-neutral-900/40 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-amber-500/50 bg-white p-0.5 shadow-[0_0_15px_rgba(245,158,11,0.25)] shrink-0">
                <img
                  src="/assets/images/logos/phoenix-official-logo.png"
                  alt="Team Phoenix Crest"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-anton text-lg tracking-wider text-white uppercase">TEAM PHOENIX</span>
                  <span className="text-neutral-500 text-xs">|</span>
                  <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-bold">
                    MEMBER PORTAL
                  </span>
                </div>
                <p className="text-[11px] text-neutral-400 font-sans">
                  Mepco Schlenk Engineering College (Autonomous), Sivakasi
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800/60 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Coming Soon Body */}
          <div className="p-8 text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-400 font-mono text-[10.5px] font-bold uppercase tracking-widest">
              <Clock className="w-3.5 h-3.5" />
              <span>Coming Soon</span>
            </div>

            <div className="space-y-2">
              <h3 className="font-['Space_Grotesk'] text-3xl font-bold text-white tracking-tight">
                Member Portal &amp; Workspace
              </h3>
              <p className="font-sans text-sm text-neutral-300 leading-relaxed max-w-sm mx-auto">
                The Team Phoenix Institutional Login, internal member workspace, and engineering portal are currently under rollout and will be available soon.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onClose();
                }}
                className="rounded-full bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-widest px-8 py-2.5 transition-all cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>

          <div className="px-6 py-3 border-t border-neutral-800/80 bg-neutral-900/30 flex items-center justify-between font-mono text-[10px] text-neutral-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500/80" />
              <span>SAEINDIA Chapter No. 2005-TN</span>
            </span>
            <span>Mepco Schlenk Engineering College</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none">
      <div className="relative w-full max-w-xl bg-[#0c0d12] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[94vh]">
        {/* Top Header */}
        <div className="px-6 py-5 border-b border-neutral-800/80 bg-neutral-900/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-amber-500/50 bg-white p-0.5 shadow-[0_0_15px_rgba(245,158,11,0.25)] shrink-0">
              <img
                src="/assets/images/logos/phoenix-official-logo.png"
                alt="Team Phoenix Crest"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-anton text-lg tracking-wider text-white uppercase">TEAM PHOENIX</span>
                <span className="text-neutral-500 text-xs">|</span>
                <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-bold">
                  MEMBER PORTAL
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 font-sans">
                Mepco Schlenk Engineering College (Autonomous), Sivakasi
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Alert Notification */}
        {errorMessage && (
          <div className="mx-6 mt-4 p-3 rounded-lg bg-red-950/40 border border-red-700/60 text-red-300 text-xs flex items-center gap-2.5 animate-fade-in">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span className="flex-1">{errorMessage}</span>
          </div>
        )}
        {successMessage && (
          <div className="mx-6 mt-4 p-3 rounded-lg bg-emerald-950/40 border border-emerald-700/60 text-emerald-300 text-xs flex items-center gap-2.5 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="flex-1">{successMessage}</span>
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW A: MAIN SIGN IN / SIGN UP TABS                     */}
        {/* ======================================================== */}
        {activeView === 'main' && (
          <>
            {/* Segmented Tab Bar: Exactly Two Primary Options */}
            <div className="px-6 pt-5 pb-3">
              <div className="grid grid-cols-2 p-1 bg-black/60 border border-neutral-800 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveTab('signin');
                    setErrorMessage(null);
                  }}
                  className={`py-2 text-xs font-mono font-bold tracking-wider rounded-lg transition-all ${
                    activeTab === 'signin'
                      ? 'bg-gradient-to-r from-amber-500 to-[#F26A21] text-black shadow-md'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  SIGN IN
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveTab('signup');
                    setErrorMessage(null);
                  }}
                  className={`py-2 text-xs font-mono font-bold tracking-wider rounded-lg transition-all ${
                    activeTab === 'signup'
                      ? 'bg-gradient-to-r from-amber-500 to-[#F26A21] text-black shadow-md'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  SIGN UP
                </button>
              </div>
            </div>

            {/* TAB CONTENT */}
            <div className="flex-1 overflow-y-auto px-6 py-3 space-y-4">
              {/* ---------------------------------------------------- */}
              {/* TAB 1: SIGN IN                                       */}
              {/* ---------------------------------------------------- */}
              {activeTab === 'signin' && (
                <form onSubmit={handleSignInSubmit} className="space-y-4 text-left animate-fade-in">
                  <div>
                    <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1.5 font-semibold">
                      Institutional Email / Username / Member ID
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={loginIdentifier}
                        onChange={(e) => setLoginIdentifier(e.target.value)}
                        placeholder="e.g. jthanik@mepcoeng.ac.in, akhileshvs, or PHX-MEM-2026-0001"
                        className="w-full pl-9 pr-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-mono text-neutral-300 uppercase tracking-wider font-semibold">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveView('forgot_password');
                          setForgotStep(1);
                          setErrorMessage(null);
                        }}
                        className="text-[11px] font-mono text-amber-400 hover:text-amber-300 hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showLoginPassword ? 'text' : 'password'}
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter your institutional password"
                        className="w-full pl-9 pr-10 py-2.5 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-500 hover:text-neutral-300"
                        title={showLoginPassword ? 'Hide password' : 'Show password'}
                      >
                        {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer text-xs text-neutral-400 hover:text-neutral-200">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="rounded border-neutral-800 bg-neutral-950 text-amber-500 focus:ring-0 focus:ring-offset-0"
                      />
                      <span>Remember session</span>
                    </label>

                    <div className="text-[11px] font-mono text-neutral-500">
                      SHA-256 Verified
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 mt-2 rounded-xl bg-gradient-to-r from-amber-500 to-[#F26A21] text-black font-mono text-xs font-bold tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.25)] cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <span>SIGN IN TO WORKSPACE</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="p-3 rounded-lg bg-neutral-900/40 border border-neutral-800/80 text-[11px] text-neutral-400 leading-relaxed">
                    <div className="font-semibold text-neutral-300 mb-0.5">Dynamic Role Resolution:</div>
                    Your permissions, executive authorities, and dashboard modules are resolved dynamically from active institutional role assignments upon sign in.
                  </div>
                </form>
              )}

              {/* ---------------------------------------------------- */}
              {/* TAB 2: SIGN UP                                       */}
              {/* ---------------------------------------------------- */}
              {activeTab === 'signup' && (
                <form onSubmit={handleSignUpSubmit} className="space-y-4 text-left animate-fade-in">
                  {/* Account Classification */}
                  <div>
                    <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1.5 font-semibold">
                      Account Classification <span className="text-amber-400">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setAccountType('INTERNAL_MEMBER')}
                        className={`p-2.5 rounded-lg border text-left transition-all ${
                          accountType === 'INTERNAL_MEMBER'
                            ? 'border-amber-500 bg-amber-500/15 text-white ring-1 ring-amber-500'
                            : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold text-xs">Internal Collegiate Member</div>
                        <div className="text-[10px] text-neutral-400 mt-0.5">Mepco Schlenk Students</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setAccountType('EXTERNAL_PARTNER')}
                        className={`p-2.5 rounded-lg border text-left transition-all ${
                          accountType === 'EXTERNAL_PARTNER'
                            ? 'border-amber-500 bg-amber-500/15 text-white ring-1 ring-amber-500'
                            : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:text-white'
                        }`}
                      >
                        <div className="font-bold text-xs">External Partner / Guest</div>
                        <div className="text-[10px] text-neutral-400 mt-0.5">Industry, Sponsors &amp; Mentors</div>
                      </button>
                    </div>
                  </div>

                  {/* Basic Identity */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                        Full Legal Name <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Akhilesh V S"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                        Email Address <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={signupEmail}
                        onChange={(e) => setSignupEmail(e.target.value)}
                        placeholder={
                          accountType === 'INTERNAL_MEMBER'
                            ? 'name@mepcoeng.ac.in'
                            : 'partner@organization.com'
                        }
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  {/* Internal Member Fields */}
                  {accountType === 'INTERNAL_MEMBER' && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                            College Roll Number <span className="text-amber-400">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={rollNo}
                            onChange={(e) => setRollNo(e.target.value.toUpperCase())}
                            placeholder="e.g. 24BME012"
                            className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 uppercase font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                            Academic Year <span className="text-amber-400">*</span>
                          </label>
                          <select
                            value={academicYear}
                            onChange={(e) => setAcademicYear(e.target.value)}
                            className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500"
                          >
                            {ACADEMIC_YEARS.map(y => (
                              <option key={y} value={y}>{y}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                          Collegiate Department <span className="text-amber-400">*</span>
                        </label>
                        <select
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500"
                        >
                          {MEPCO_DEPARTMENTS.map(d => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                    </>
                  )}

                  {/* External Partner Fields */}
                  {accountType === 'EXTERNAL_PARTNER' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                          Company / Institution <span className="text-amber-400">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={organizationName}
                          onChange={(e) => setOrganizationName(e.target.value)}
                          placeholder="e.g. Tata Advanced Systems / SAEINDIA"
                          className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                          Professional Designation
                        </label>
                        <input
                          type="text"
                          value={designation}
                          onChange={(e) => setDesignation(e.target.value)}
                          placeholder="e.g. Lead Aerospace Engineer / Jury"
                          className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>
                  )}

                  {/* Contact & Username */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 94883 00000"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                        Desired Username <span className="text-neutral-500">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        value={desiredUsername}
                        onChange={(e) => setDesiredUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                        placeholder="e.g. akhilesh_aero"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>
                  </div>

                  {/* Password & Confirm */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                        Create Password <span className="text-amber-400">* (min 8)</span>
                      </label>
                      <input
                        type={showSignupPassword ? 'text' : 'password'}
                        required
                        value={signupPassword}
                        onChange={(e) => setSignupPassword(e.target.value)}
                        placeholder="At least 8 characters"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                        Confirm Password <span className="text-amber-400">*</span>
                      </label>
                      <input
                        type={showSignupPassword ? 'text' : 'password'}
                        required
                        value={signupConfirmPassword}
                        onChange={(e) => setSignupConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 mt-2 rounded-xl bg-gradient-to-r from-amber-500 to-[#F26A21] text-black font-mono text-xs font-bold tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.25)] cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <span>CONTINUE TO EMAIL VERIFICATION</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </>
        )}

        {/* ======================================================== */}
        {/* VIEW B: 6-DIGIT EMAIL OTP VERIFICATION                   */}
        {/* ======================================================== */}
        {activeView === 'otp_verify' && (
          <div className="flex-1 overflow-y-auto px-6 py-6 text-left space-y-5 animate-fade-in">
            <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>STEP 2 // EMAIL OTP VERIFICATION</span>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white font-['Space_Grotesk']">
                Confirm Your Institutional Email
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                A single-use 6-digit verification code has been dispatched to:
              </p>
              <div className="mt-1 font-mono text-amber-300 text-xs font-bold bg-neutral-900/60 border border-neutral-800 px-3 py-1.5 rounded-lg inline-block">
                {otpTargetEmail}
              </div>
            </div>

            {/* 6-Digit Numeric OTP Inputs */}
            <form onSubmit={handleVerifyOtpSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-2 font-semibold">
                  Enter 6-Digit Numeric Code
                </label>
                <div className="flex justify-between gap-2 max-w-sm mx-auto">
                  {otpDigits.map((digit, idx) => (
                    <input
                      key={idx}
                      ref={el => (otpInputRefs.current[idx] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={e => handleOtpChange(idx, e.target.value)}
                      onKeyDown={e => handleOtpKeyDown(idx, e)}
                      onPaste={handleOtpPaste}
                      className="w-12 h-14 text-center text-xl font-mono font-bold bg-neutral-950 border border-neutral-700 rounded-xl text-amber-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-all"
                    />
                  ))}
                </div>
              </div>

              {/* Expiry Timer & Resend */}
              <div className="flex items-center justify-between text-xs font-mono pt-2">
                <div className="flex items-center gap-1.5 text-neutral-400">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Code expires in: <strong className="text-amber-400">{formatTimer(otpTimer)}</strong></span>
                </div>

                <button
                  type="button"
                  disabled={resendCooldown > 0 || isSubmitting}
                  onClick={handleResendOtp}
                  className="text-amber-400 hover:text-amber-300 disabled:text-neutral-600 disabled:cursor-not-allowed transition-colors"
                >
                  {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Code'}
                </button>
              </div>

              {/* Development Hint for seamless testing */}
              {dispatchedOtpHint && (
                <div className="p-2.5 rounded-lg bg-neutral-900/70 border border-neutral-800 text-[11px] font-mono text-neutral-400 flex items-center justify-between">
                  <span>DISPATCH LOGGED IN db.outgoingEmails:</span>
                  <span className="text-amber-300 font-bold tracking-widest">{dispatchedOtpHint}</span>
                </div>
              )}

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveView('main');
                    setErrorMessage(null);
                  }}
                  className="px-4 py-2.5 rounded-xl border border-neutral-800 bg-neutral-900 text-xs font-mono text-neutral-300 hover:text-white transition-colors"
                >
                  BACK
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting || otpDigits.join('').length !== 6}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#F26A21] text-black font-mono text-xs font-bold tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.25)] cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <span>VERIFY &amp; ACTIVATE ACCOUNT</span>
                      <CheckCircle2 className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW C: FORGOT PASSWORD WORKFLOW                         */}
        {/* ======================================================== */}
        {activeView === 'forgot_password' && (
          <div className="flex-1 overflow-y-auto px-6 py-6 text-left space-y-4 animate-fade-in">
            <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold uppercase tracking-wider">
              <KeyRound className="w-4 h-4" />
              <span>PASSWORD RECOVERY // INSTITUTIONAL CREDENTIAL RESET</span>
            </div>

            {forgotStep === 1 && (
              <form onSubmit={handleForgotSendOtp} className="space-y-4">
                <p className="text-xs text-neutral-400">
                  Enter your registered institutional email address. A single-use 6-digit numeric verification code will be dispatched to verify your identity.
                </p>

                <div>
                  <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1.5 font-semibold">
                    Registered Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="name@mepcoeng.ac.in"
                    className="w-full px-3 py-2.5 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView('main');
                      setErrorMessage(null);
                    }}
                    className="px-4 py-2.5 rounded-xl border border-neutral-800 bg-neutral-900 text-xs font-mono text-neutral-300 hover:text-white transition-colors"
                  >
                    BACK TO SIGN IN
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#F26A21] text-black font-mono text-xs font-bold tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <span>SEND RESET CODE</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {forgotStep === 2 && (
              <form onSubmit={handleForgotResetSubmit} className="space-y-4">
                <p className="text-xs text-neutral-400">
                  Enter the 6-digit verification code sent to <strong className="text-amber-400">{otpTargetEmail}</strong> and your new password.
                </p>

                {/* 6-digit Code */}
                <div>
                  <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-2 font-semibold">
                    6-Digit Verification Code
                  </label>
                  <div className="flex justify-between gap-2 max-w-sm mx-auto">
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={el => (otpInputRefs.current[idx] = el)}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={e => handleOtpChange(idx, e.target.value)}
                        onKeyDown={e => handleOtpKeyDown(idx, e)}
                        onPaste={handleOtpPaste}
                        className="w-12 h-14 text-center text-xl font-mono font-bold bg-neutral-950 border border-neutral-700 rounded-xl text-amber-400 focus:outline-none focus:border-amber-400 transition-all"
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                      New Password (min 8)
                    </label>
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="At least 8 characters"
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider mb-1 font-semibold">
                      Confirm New Password
                    </label>
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      required
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      placeholder="Re-enter new password"
                      className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 rounded-lg text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {dispatchedOtpHint && (
                  <div className="p-2.5 rounded-lg bg-neutral-900/70 border border-neutral-800 text-[11px] font-mono text-neutral-400 flex items-center justify-between">
                    <span>DISPATCH LOGGED:</span>
                    <span className="text-amber-300 font-bold tracking-widest">{dispatchedOtpHint}</span>
                  </div>
                )}

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setForgotStep(1);
                      setErrorMessage(null);
                    }}
                    className="px-4 py-2.5 rounded-xl border border-neutral-800 bg-neutral-900 text-xs font-mono text-neutral-300 hover:text-white transition-colors"
                  >
                    BACK
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-[#F26A21] text-black font-mono text-xs font-bold tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <span>UPDATE PASSWORD &amp; SIGN IN</span>
                        <CheckCircle2 className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Modal Footer Security Badge */}
        <div className="px-6 py-3 border-t border-neutral-800/80 bg-neutral-900/30 flex items-center justify-between text-[11px] font-mono text-neutral-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>SAEINDIA Collegiate Club Security Architecture</span>
          </div>
          <span>Mepco Schlenk Engineering College</span>
        </div>
      </div>
    </div>
  );
};
