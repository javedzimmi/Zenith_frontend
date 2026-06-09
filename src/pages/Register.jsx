import React, { useContext, useEffect, useRef, useState } from 'react'
import axios from "axios"
import { toast } from "react-toastify"
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

import google from "../images/google.png"
import { IoMdEye } from "react-icons/io";
import { IoMdEyeOff } from "react-icons/io";
const Register = () => {

  const [otp, setOtp] = useState(new Array(6).fill(""));
  const inputRefs = useRef([]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { token, setToken, lang, setLang } = useContext(AppContext)
  const navigate = useNavigate();

  const [state, setState] = useState('Sign Up')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPass, setConfirmPass] = useState('')
  const [loading, setLoading] = useState(false)
  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return; // sirf 0–9 allow

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // next box auto focus
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };


  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };


  const sendOtp = async () => {
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/forgot_password", {
        email: email,
      });

      if (response.data.success) {
        toast.success("OTP sent to your email");
        setState("reset")

      } else {
        toast.error(response.data.message);
      }

    } catch (error) {

      toast.error("Failed to send OTP");
    }
  };


  const verifyOtp = async () => {
    if (!otp) {
      toast.error("please enter otp")
      return
    }

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/reset_password", {
        email: email,
        otp: otp,

      });

      if (response.data.success) {
        toast.success("otp verify successful!");
        setState("change");
      } else {
        toast.error(response.data.message);
      }

    } catch (error) {
      toast.error(error.response?.data?.detail || "OTP verification failed");
    }
  }


  const set_new_password = async (e) => {
    e.preventDefault();

    if (!newPassword || !confirmNewPassword) {
      toast.error("Enter both passwords");
      return;
    }

    if (newPassword !== confirmNewPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/set_password", {
        email: email,
        new_password: newPassword,
        confirm_password: confirmNewPassword
      });

      if (response.data.success) {
        toast.success("Password reset successfully");
        setState("Login");
      } else {
        toast.error(response.data.message);
      }

    } catch (error) {
      toast.error(error.response?.data?.detail || "Password reset failed");
    }
  };

  const verifyuser = async () => {
    const finalOtp = otp.join("");

    if (finalOtp.length !== 6) {
      toast.error("Please enter complete OTP");
      return;
    }

    try {
      const response = await axios.post("http://127.0.0.1:8000/api/verify-email", {
        email: email,
        otp: finalOtp,

      });

      if (response.data.success) {
        toast.success("user verify successful!");
        setState("Login");

      } else {
        toast.error(response.data.message);
      }

    } catch (error) {
      toast.error(error.response?.data?.detail || "OTP verification failed");
    }

  }
  const submitHandler = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)

      // SIGN UP
      if (state === 'Sign Up') {
        const response = await axios.post("http://127.0.0.1:8000/api/sign_up", {
          name,
          email,
          password,
          confirm_password: confirmPass
        });

        if (response?.data?.success) {
          toast.success("Signup successful")

          // localStorage.setItem("token", response.data.access_token)
          // localStorage.setItem("role",response.data.role)

          // setToken(response.data.access_token)

          setName("")
          setEmail("")
          setPassword("")
          setConfirmPass("")
          setState("verify-email")

        } else {
          toast.error(response.data.message)
        }
      }

      // LOGIN
      if (state === "Login") {
        const response = await axios.post("http://127.0.0.1:8000/api/login_user",
          { email, password },
          {
            headers: {
              timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
            }
          }
        )

        if (response?.data?.success) {
          toast.success(response?.data?.message)

          localStorage.setItem("token", response.data.access_token)
          console.log("data is here bosss", response.data)
          const userLang = response.data.user.lang || "en"
          setLang(userLang)
          localStorage.setItem("lang", userLang)


          // localStorage.setItem("expires_at", response.data.expires_at)

          localStorage.setItem("roles", JSON.stringify(response.data.user.roles))

          localStorage.setItem("permissions", JSON.stringify(response.data.user.permissions))


          setToken(response.data.access_token)

          setEmail("")
          setPassword("")
        } else {
          toast.error(response.data.message)
        }
      }

    } catch (error) {
      if (error.response?.status === 403) {
        toast.error(error.response.data.details)
        setState("verify-email");
      }
      toast.error(
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Something went wrong"
      )


    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    if (token) {
      navigate("/dashboard")
    }
    if (!token) {
      navigate("/account")
    }

  }, [token])


  if (state === "verify-email") {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-4">

          <h3 className="text-2xl font-semibold text-center mb-4">
            Verify Your Email
          </h3>

          <p className="text-center text-gray-600 mb-3">
            OTP sent to your email <span className="font-semibold">{email}</span>
          </p>


          <label className="block mb-2 font-medium text-center">Enter 6 Digit OTP</label>
          <div className="flex justify-center gap-2 mb-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-12 h-12 text-center text-xl border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            ))}
          </div>



          <button
            className="w-full bg-green-600 text-white p-2 rounded-md"
            onClick={verifyuser}
          >
            Verify OTP
          </button>

          <button
            className="w-full border p-2 rounded-md mt-3"
            onClick={() => setState("Login")}
          >
            Back to Login
          </button>

        </div>
      </div>
    );
  }


  return (

    <div >


      <div className="flex justify-center items-start min-h-screen bg-blue-50 pt-3">
        <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-5 min-h-[460px]">

          {/* HEADER */}
          <h3 className="text-2xl font-semibold text-center mb-1">
            {state === "Sign Up" && "Create Account"}
            {state === "Login" && "Login"}
            {state === "Forgot" && "Reset Password"}

          </h3>

          <button></button>
          <form onSubmit={submitHandler} className='px-8'>

            {/* SIGN UP FORM */}
            {state === "Sign Up" && (
              <>
                <label className="block mb-1 text-sm font-normal">Full Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded-2xl mb-1  border  
             border-gray-500 
              focus:outline-none 
             "
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />

                <label className="block mb-2 text-sm font-normal">Email</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border rounded-2xl mb-1  border 
            border-gray-500  focus:outline-none "
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />


                <label className="block mb-2 text-sm font-normal">Password</label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border rounded-2xl mb-1 border 
            border-gray-400 focus:outline-none"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <label className="block mb-1 text-sm font-normal">Confirm Password</label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border rounded-2xl mb-1 border 
            border-gray-400 focus:outline-none
            "
                  placeholder="Confirm password"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  required
                />
              </>
            )}


            {/* LOGIN FORM */}
            {state === "Login" && (
              <>
                <label className="block mb-2 text-sm font-normal">Email</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border rounded-2xl mb-3  border 
            border-gray-500 focus:outline-none
            
             "
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <label className="block mb-2 text-sm font-normal">Password</label>

                <div className="relative mb-1">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="w-full px-3 py-2 border rounded-2xl border-gray-500 focus:outline-none pr-10"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  {/* Eye Icon */}
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-500 select-none"
                  >
                    {showPassword ? <IoMdEyeOff /> : <IoMdEye />}
                  </span>
                </div>



                <div className="text-left text-sm font-normal">
                  <span
                    className="text-blue-600 cursor-pointer"
                    onClick={() => setState("Forgot")}
                  >
                    Forgotten your Password?
                  </span>
                </div>


              </>
            )}

            {/* FORGOT PASSWORD */}
            {state === "Forgot" && (
              <>
                <label className="block mb-2 text-sm font-normal">Enter your email</label>
                <input
                  type="email"
                  className="w-full p-2 border rounded-md mb-3"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="w-full bg-blue-600 text-white p-2 rounded-md mt-2"
                  onClick={sendOtp}
                >
                  Send Reset Link
                </button>

                <button
                  type="button"
                  className="w-full border p-2 rounded-md mt-3"
                  onClick={() => setState("Login")}
                >
                  Back to Login
                </button>
              </>
            )}

            {/* OTP SCREEN */}
            {state === "reset" && (
              <>
                <label className="block mb-2 text-sm font-normal">Enter OTP</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded-md mb-3"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />

                <button
                  type="button"
                  className="w-full bg-green-600 text-white p-2 rounded-md"
                  onClick={verifyOtp}
                >
                  Submit OTP
                </button>
              </>
            )}

            {/* CHANGE PASSWORD */}
            {state === "change" && (
              <>
                <label className="block mb-2 text-sm font-normal">New Password</label>
                <input
                  type="password"
                  className="w-full p-2 border rounded-md mb-3"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />

                <label className="block mb-2 font-medium">Confirm Password</label>
                <input
                  type="password"
                  className="w-full p-2 border rounded-md mb-4"
                  placeholder="Confirm new password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                />

                <button
                  type="button"
                  className="w-full bg-green-600 text-white p-2 rounded-md"
                  onClick={set_new_password}
                >
                  Change Password
                </button>
              </>
            )}

            {/* MAIN BUTTON */}
            {state !== "Forgot" && state !== "reset" && state !== "change" && (
              <div> <button
                type="submit"
                className="w-full bg-red-600 text-white p-1 rounded-2xl mt-2"
                disabled={loading}
              >
                {loading ? "Please wait..." : state === "Sign Up" ? "Sign Up" : "Login"}
              </button>
               

              </div>

            )}
          </form>

          {/* REGISTER / LOGIN TOGGLE */}
          {state !== "Forgot" && state !== "reset" && state !== "change" && (
            <div className="text-center mt-3">
              {state === "Sign Up" ? (
                <>
                  <div className='flex items-center'>

                    <p className='text-sm font-normal'>Already have an account?</p>
                    <span
                      className="text-blue-600 text-sm font-normal cursor-pointer ml-1"
                      onClick={() => setState("Login")}
                    >
                      Login here
                    </span>
                  </div>

                </>
              ) : (
                <>
                  <div className='flex items-center'>
                    <p className='text-sm font-normal'>Don’t have an account?</p>

                    <span
                      className="text-blue-600 text-sm font-normal cursor-pointer ml-1"
                      onClick={() => setState("Sign Up")}
                    >
                      Register here
                    </span>


                  </div>
                  <p className="text-sm text-gray-500 text-center mt-3">
                    Log in to manage your tasks, track progress, and stay productive every day.
                  </p>

                </>
              )}
            </div>
          )}




        </div>

      </div>


    </div>
  )
}

export default Register
