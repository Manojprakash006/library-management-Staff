import React from "react";
import { FONT, COLORS } from "../../constant/Constant";

function Login() {
  return (
    <div
      className="min-h-screen border border-gray-200 flex flex-col md:flex-row"
      style={{ fontFamily: FONT.f1 }}>
      <div className=" text-white p-6 md:p-10 md:w-1/2" style={{ background: `linear-gradient(90deg, ${COLORS.login.l1} 40%, ${COLORS.login.l2} 100%, ${COLORS.login.l3} 40%)` }}>
        <p className="mb-6">← Back to Home</p>

    <div className=" flex gap-5">
      
             <img src="src/assets/Login/Container (1).png"
          alt=""
          className="w-10 h-10 mb-4"/>
      <div>
    
        <h2 className="text-lg font-bold">City Library</h2>
        <p className="text-sm mb-8">Management System</p>
      </div>

    </div>

        <h1 className="text-3xl font-bold mb-2">Staff Portal Access</h1>
        <p className="mb-8">Manage library operations efficiently</p>

        <div className="space-y-6">
          <div className="flex gap-3 items-start">
            <img
              src="src/assets/Login/Container (2).png"
              className="w-6 h-6"/>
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
              className="w-6 h-6"/>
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
              className="w-6 h-6"/>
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
          <img src="src/assets/Login/Container (5).png"alt=""
            className="mx-auto mb-4 w-10 h-10" />

          <h2 className="text-xl font-bold text-center mb-2">
            Staff Login
          </h2>
          <p className="text-center text-gray-500 mb-6">
            Enter your credentials to access the staff portal
          </p>

          <div className="mb-4">
  <label className="text-sm">Username</label>

  <div className="relative">
    <img
      src="src/assets/navbaricon/profileicon.png"
      className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2" alt=""/>

    <input type="text"
      placeholder="Enter your username"
      className="w-full border p-2 pl-10 rounded mt-1"/>
  </div>
</div>
    <div className="mb-6">
  <label className="text-sm">Password</label>

  <div className="relative">
    <img
      src="src/assets/Login/Icon (1).png"
      className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2" alt=""/>

    <input
      type="password"
      placeholder="Enter your password"
      className="w-full border p-2 pl-10 rounded mt-1" />
  </div>
</div>
 <button className="w-full bg-blue-600 text-white p-2 rounded">
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
