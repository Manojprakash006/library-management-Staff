import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FONT, COLORS } from "../../constant/Constant";
import { login } from "../../store/features/auth/authThunks";
import { fetchLibraryInfo } from "../../store/slices/libraryInfoSlice";
import type { AppDispatch, RootState } from "../../store/store";
import eyeIcon from "../../assets/Login/eyeIcon.png";
import closedEyeIcon from "../../assets/login/closedEyeIcon.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showError, setShowError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { isLoading, error, user } = useSelector((state: RootState) => state.auth);
  const { info: libInfo } = useSelector((state: RootState) => state.libraryInfo);

  // Redirect if already logged in
  React.useEffect(() => {
    dispatch(fetchLibraryInfo());
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setShowError(false);


    try {
      await dispatch(login({ email, password })).unwrap();
      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error: any) {
      console.error("Login error:", error);
      toast.error(error || "Login failed!");
      setShowError(true);
    }
  };

  return (
    <div
      className="min-h-screen border border-gray-200 flex flex-col md:flex-row"
      style={{ fontFamily: FONT.f1 }}>
      <div className=" text-white p-6 md:p-10 md:w-1/2" style={{ background: `linear-gradient(90deg, ${COLORS.login.l1} 40%, ${COLORS.login.l2} 100%, ${COLORS.login.l3} 40%)` }}>

        <div className=" flex gap-5">

          <img src="src/assets/Login/Container (1).png"
            alt=""
            className="w-10 h-10 mb-4" />
          <div>

            <h2 className="text-lg font-bold">{libInfo?.libraryName || "City Library"}</h2>
            <p className="text-sm mb-8">Management System</p>
          </div>

        </div>

        <h1 className="text-3xl font-bold mb-2">Staff Portal Access</h1>
        <p className="mb-8">Manage library operations efficiently</p>

        <div className="space-y-6">
          <div className="flex gap-3 items-start">
            <img
              src="src/assets/Login/Container (2).png"
              className="w-6 h-6" />
            <div>
              <h3 className="font-semibold">Secure Access</h3>
              <p className="text-sm">
                Protected login for staff members only
              </p>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <img
              src="src/assets/Login/Container (3).png"
              className="w-6 h-6" />
            <div>
              <h3 className="font-semibold">Manage Books</h3>
              <p className="text-sm">
                Handle book requests, issues, and returns
              </p>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <img
              src="src/assets/Login/Container (4).png"
              className="w-6 h-6" />
            <div>
              <h3 className="font-semibold">Member Support</h3>
              <p className="text-sm">
                Assist members with their library needs
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-100 flex  items-center justify-center  md:w-1/2">
        <div className="bg-white p-6 md:p-8  shadow border border-gray-300 rounded-lg shadow-md w-full max-w-sm">
          <img src="src/assets/Login/Container (5).png" alt=""
            className="mx-auto mb-4 w-10 h-10" />

          <h2 className="text-xl font-bold text-center mb-2">
            Staff Login
          </h2>
          <p className="text-center text-gray-500 mb-6">
            Enter your credentials to access the staff portal
          </p>

          {showError && error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="text-sm">Email</label>

              <div className="relative">
                <img
                  src="src/assets/navbaricon/profileicon.png"
                  className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2" alt="" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full border p-2 pl-10 rounded mt-1 border-gray-200"
                  required
                />
              </div>
            </div>
            <div className="mb-6">
              <label className="text-sm">Password</label>

              <div className="flex items-center border rounded-xl px-3 py- border-gray-200">
                <img
                  src="src/assets/Login/Icon (1).png"
                  className="w-5 h-5" alt="" />

                <input
                  type={showPassword? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full outline-none p-2 pl-10 rounded mt-1"
                  required
                />
                <img src={showPassword ? eyeIcon : closedEyeIcon} 
                  alt="Eye Toggle" 
                  className="w-5 h-5 object-contain cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)} />
              </div>
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white cursor-pointer p-2 rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
