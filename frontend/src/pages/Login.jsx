import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, Eye, EyeOff } from "lucide-react";
import { signInWithGoogle } from "../firebase";
import axios from "axios";

const Login = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");      // ✔ Correct
  const [password, setPassword] = useState(""); // ✔ Correct

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const navigate = useNavigate();


  // ---------------------- VALIDATION ----------------------
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePassword = (password) => {
    const lengthCheck = password.length >= 8;
    const upperCheck = /[A-Z]/.test(password);
    const lowerCheck = /[a-z]/.test(password);
    const numberCheck = /[0-9]/.test(password);
    const specialCheck = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const startCheck = /^[A-Za-z0-9]/.test(password);

    return {
      isValid:
        lengthCheck &&
        upperCheck &&
        lowerCheck &&
        numberCheck &&
        specialCheck &&
        startCheck,
    };
  };

  // ---------------------- HANDLE LOGIN ----------------------
  const handleLogin = async (e) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email.");
      return;
    }

    if (!validatePassword(password).isValid) {
      setPasswordError("Invalid password format.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post("http://127.0.0.1:5000/auth/login", {
        email,
        password,
      });

      if (response.data.message === "Login successful") {
        alert(
          `Welcome back, ${response.data.first_name}! 🌟 (Streak: ${response.data.streak} days)`
        );

        onLogin({ email });
        navigate("/dashboard");
      } else {
        alert(response.data.error || "Invalid credentials");
      }
    } catch (err) {
      console.error("Login Error:", err);
      alert("Login failed. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  // ---------------------- GOOGLE LOGIN ----------------------
  const handleGoogleLogin = async () => {
    try {
      const user = await signInWithGoogle();
      onLogin(user);
      navigate("/dashboard");
    } catch (err) {
      console.error("Google sign-in Error:", err);
      alert("Google Sign-in failed. Try again!");
    }
  };

  // ---------------------- UI ----------------------
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-[#fbe5e0] relative overflow-hidden">
      <div
        className={`
          relative z-10 w-full max-w-md px-8 py-10
          bg-[#ab6b51] shadow-2xl rounded-xl border border-[#a47551]
          hover:scale-105 hover:shadow-3xl transition-all duration-500 ease-in-out
          animate-fadeIn text-white
        `}
      >
        <h2 className="text-4xl font-bold text-center mb-3 animate-slideDown">
          Welcome Back
        </h2>

        <p className="text-center text-sm mb-6 animate-slideUp">
          Login to continue exploring{" "}
          <span className="font-semibold text-[#2f435a]">TimelineX</span>
        </p>

        <form onSubmit={handleLogin} className="space-y-4 text-sm">
          {/* Email input */}
          <div className="relative animate-slideLeft">
            <User className="absolute left-3 top-3 w-4 h-4 text-[#9c5a40]" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-md border border-[#5C3A21] bg-white/60 text-black focus:ring-1"
            />
            {emailError && (
              <p className="text-xs text-white mt-1">{emailError}</p>
            )}
          </div>

          {/* Password input */}
          <div className="relative animate-slideRight">
            <Lock className="absolute left-3 top-3 w-4 h-4 text-[#9c5a40]" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-9 pr-10 py-2 rounded-md border border-[#5C3A21] bg-white/60 text-black"
            />

            <div
              className="absolute right-3 top-3 cursor-pointer text-black"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </div>

            {passwordError && (
              <p className="text-xs text-white mt-1">{passwordError}</p>
            )}
          </div>

          {/* Login button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-md font-semibold text-white text-lg bg-[#523a28] shadow-md hover:shadow-lg hover:opacity-95"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-4">
          <hr className="flex-grow border-[#654321]" />
          <span className="px-2 text-xs text-white">OR</span>
          <hr className="flex-grow border-[#654321]" />
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          className="w-full py-2 flex items-center justify-center gap-2 rounded-md bg-white/80 hover:bg-amber-50 transition text-black"
        >
          <img
            src="https://www.svgrepo.com/show/355037/google.svg"
            className="w-5 h-5"
          />
          Continue with Google
        </button>

        {/* Signup Link */}
        <p className="mt-4 text-center text-xs">
          Don’t have an account?{" "}
          <button
            onClick={() => navigate("/signup")}
            className="text-[#2f435a] font-semibold hover:underline bg-transparent p-0 m-0 inline-flex items-center"
          >
          Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
