import React, { useState } from "react";
import { User, Lock, Mail, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { signInWithGoogle } from "../firebase";
import axios from "axios";

const Signup = ({ onSignup }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [termsError, setTermsError] = useState("");

  // ---------------------- FIRST NAME VALIDATION ----------------------
  const validateFirstName = (name) => {
    const regex = /^[A-Za-z]+([ -][A-Za-z]+)?$/;
    return (
      regex.test(name) &&
      name.length >= 2 &&
      name.length <= 30 &&
      !/\s{2,}/.test(name)
    );
  };

  // ---------------------- LAST NAME VALIDATION ----------------------
  const validateLastName = (name) => {
    const regex = /^[A-Za-z]+([ '-][A-Za-z]+)*$/;
    return (
      regex.test(name) &&
      name.length >= 1 &&
      name.length <= 30 &&
      !/\s{2,}/.test(name)
    );
  };

  // ---------------------- EMAIL VALIDATION ----------------------
  const validateEmail = (email) => {
    const regex =
      /^[A-Za-z0-9]+(?:[._-][A-Za-z0-9]+)*@[A-Za-z0-9-]+\.[A-Za-z]{2,10}$/;
    return regex.test(email);
  };

  // ---------------------- PASSWORD VALIDATION ----------------------
  const validatePassword = (password) => {
    const minLength = password.length >= 8 && password.length <= 20;
    const upper = /[A-Z]/.test(password);
    const lower = /[a-z]/.test(password);
    const number = /[0-9]/.test(password);
    const special = /[!@#$%^&*()_\-+={}[\]\\/?.,|]/.test(password);
    const noSpace = !/\s/.test(password);
    const noRepeat = !/(.)\1{3,}/.test(password);
    const notCommon = !["password", "12345678", "qwerty", "admin123"].includes(
      password.toLowerCase()
    );

    return (
      minLength &&
      upper &&
      lower &&
      number &&
      special &&
      noSpace &&
      noRepeat &&
      notCommon
    );
  };

  // ---------------------- HANDLE SIGNUP ----------------------
  const handleSignup = async (e) => {
    e.preventDefault();

    setFirstNameError("");
    setLastNameError("");
    setEmailError("");
    setPasswordError("");
    setConfirmPasswordError("");
    setTermsError("");

    if (!validateFirstName(firstName)) {
      setFirstNameError(
        "First name must be 2–30 letters, no numbers, no emojis, no extra spaces."
      );
      return;
    }

    if (!validateLastName(lastName)) {
      setLastNameError(
        "Last name must be 1–30 letters, may include apostrophe or hyphen."
      );
      return;
    }

    if (!validateEmail(email)) {
      setEmailError("Enter a valid email like username@domain.com");
      return;
    }

    if (!validatePassword(password)) {
      setPasswordError(
        "Password must be 8–20 chars, include uppercase, lowercase, number, special char, no spaces, no weak patterns."
      );
      return;
    }

    if (
      password.toLowerCase().includes(firstName.toLowerCase()) ||
      password.toLowerCase().includes(lastName.toLowerCase())
    ) {
      setPasswordError("Password cannot contain your name.");
      return;
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError("Passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      setTermsError("You must agree to Terms & Conditions.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post("http://127.0.0.1:5000/auth/signup", {
        first_name: firstName,
        last_name: lastName,
        email,
        password,
      });

      if (response.data.message === "Signup successful") {
        alert("Signup Successful!");
        onSignup({ email });
        navigate("/interests");
      } else {
        alert(response.data.error || "Signup failed");
      }
    } catch (error) {
      console.error("Signup Error:", error);
      alert("Signup failed. Check your backend and try again.");
    } finally {
      setLoading(false);
    }
  };

  // ---------------------- GOOGLE SIGNUP (UPDATED) ----------------------
  const handleGoogleSignup = async () => {
    try {
      const googleUser = await signInWithGoogle();

      // Send Google user info to backend
      const response = await axios.post("http://127.0.0.1:5000/auth/google-signup", {
        first_name: googleUser.firstName,
        last_name: googleUser.lastName,
        email: googleUser.email,
        password: googleUser.password, // auto-generated
        profile_pic: googleUser.photoURL
      });

      if (response.data.message === "Signup successful") {
        onSignup(googleUser);
        navigate("/interests");
      } else {
        alert(response.data.error || "Google signup failed");
      }
    } catch (err) {
      console.error("Google sign-in Error:", err);
      alert("Google Sign-up failed. Try again!");
    }
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-[#fbe5e0]">
      <div className="relative z-10 w-full max-w-md px-8 py-10 bg-[#ab6b51] shadow-2xl rounded-xl border border-[#9c5a40] hover:scale-105 transition-all duration-500 text-white">
        
        <h2 className="text-4xl font-bold text-center mb-3 animate-slideDown">
          Create Account
        </h2>

        <p className="text-center text-sm mb-6 animate-slideUp">
          Join <span className="font-semibold text-[#2f435a]">TimelineX</span> and start exploring!
        </p>

        <form onSubmit={handleSignup} className="space-y-4 text-sm">

          {/* First Name */}
          <div className="relative animate-slideLeft">
            <User className="absolute left-3 top-3 w-4 h-4 text-[#9c5a40]" />
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="w-full pl-9 pr-3 py-2 rounded-md border bg-white/60 text-black"
            />
            {firstNameError && <p className="text-xs text-white mt-1">{firstNameError}</p>}
          </div>

          {/* Last Name */}
          <div className="relative animate-slideLeft">
            <User className="absolute left-3 top-3 w-4 h-4 text-[#9c5a40]" />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              className="w-full pl-9 pr-3 py-2 rounded-md border bg-white/60 text-black"
            />
            {lastNameError && <p className="text-xs text-white mt-1">{lastNameError}</p>}
          </div>

          {/* Email */}
          <div className="relative animate-slideLeft">
            <Mail className="absolute left-3 top-3 w-4 h-4 text-[#9c5a40]" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-9 pr-3 py-2 rounded-md border bg-white/60 text-black"
            />
            {emailError && <p className="text-xs text-white mt-1">{emailError}</p>}
          </div>

          {/* Password */}
          <div className="relative animate-slideRight">
            <Lock className="absolute left-3 top-3 w-4 h-4 text-[#9c5a40]" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-9 pr-10 py-2 rounded-md border bg-white/60 text-black"
            />
            <div
              className="absolute right-3 top-3 cursor-pointer text-black"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </div>
            {passwordError && <p className="text-xs text-white mt-1">{passwordError}</p>}
          </div>

          {/* Confirm Password */}
          <div className="relative animate-slideRight">
            <Lock className="absolute left-3 top-3 w-4 h-4 text-[#9c5a40]" />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full pl-9 pr-3 py-2 rounded-md border bg-white/60 text-black"
            />
            {confirmPasswordError && (
              <p className="text-xs text-white mt-1">{confirmPasswordError}</p>
            )}
          </div>

          {/* Terms & Conditions */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={() => setAcceptedTerms(!acceptedTerms)}
            />
            <p className="text-xs">I agree to the Terms & Conditions</p>
          </div>
          {termsError && <p className="text-xs text-white">{termsError}</p>}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-md font-semibold text-white text-lg bg-[#523a28] shadow-md hover:opacity-95"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-4">
          <hr className="flex-grow border-[#654321]" />
          <span className="px-2 text-xs">OR</span>
          <hr className="flex-grow border-[#654321]" />
        </div>

        {/* Google Signup */}
        <button
          onClick={handleGoogleSignup}
          className="w-full py-3 bg-white flex items-center justify-center gap-2 rounded-xl bg-white/80 hover:bg-amber-50 transition text-black"
        >
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        {/* Already have account */}
        <div className="mt-4 text-center">
          <p className="text-xs">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-[#2f435a] font-semibold hover:underline bg-transparent p-0 m-0 inline-flex items-center"
            >
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
