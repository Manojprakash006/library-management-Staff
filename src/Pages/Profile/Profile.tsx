import React from "react";
import { FONT, COLORS } from "../../constant/Constant";

const Profile: React.FC = () => {
  return (
    <div className="p-6 min-h-screen space-y-6" style={{ fontFamily: FONT.f1 }}>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-gray-300 shadow bg-white">
          <div
            className="flex items-center gap-2 px-4 py-3 rounded-t-xl"
            style={{ background: COLORS.books.b2 }}>
            <img src="src/assets/profile/Container (1).png" alt="icon" />
            <h2 className="font-semibold">Profile Picture</h2>
          </div>

          <div className="flex flex-col items-center justify-center py-6">
            <div className="relative">
              <div  className="w-20 h-20 rounded-full flex items-center justify-center font-bold text-white"
                style={{ background: `linear-gradient(90deg, ${COLORS.header.h1} 0%, ${COLORS.header.h2} 50%, ${COLORS.header.h3} 100%)`}}>
                J
              </div>

              <div className="absolute bottom-0 right-0 w-8 h-8">
                <img src="src/assets/profile/Label.png" alt="camera" />
              </div>
            </div>

            <h3 className="mt-4 font-semibold">John Smith</h3>
            <p className="text-sm text-gray-500">STAFF001</p>

            <span className="mt-2 bg-green-500 text-white text-xs px-3 py-1 rounded-full">
              Active
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 shadow bg-white">
          <div
            className="flex items-center gap-2 px-4 py-3  rounded-t-xl"
            style={{ background: COLORS.analytic.a1 }} >
            <img src="src/assets/analyticicon/Container (2).png" alt="icon" />
            <h2 className="font-semibold">Rack Utilization</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 text-sm">

            {[
              { icon: "Icon (1).png", label: "Email", value: "johnsmith@gmail.com" },
              { icon: "Icon (5).png", label: "Qualification", value: "15 Mar 2024" },
              { icon: "Icon (2).png", label: "Phone", value: "Rack 05" },
              { icon: "Icon (6).png", label: "Department", value: "Science" },
              { icon: "Icon (3).png", label: "Address", value: "N/A" },
              { icon: "Icon (7).png", label: "Shift", value: "15 Mar 2024" },
              { icon: "Icon (4).png", label: "Emergency Contact", value: "Science" },
              { icon: "Icon (8).png", label: "Join Date", value: "15 Mar 2024" }
            ].map((item, index) => (
              <div key={index}>
                <p className="flex items-center gap-2 text-gray-500">
                  <img src={`src/assets/profile/${item.icon}`} alt="" />
                  {item.label}
                </p>
                <p className="font-bold">{item.value}</p>
              </div>
            ))}

          </div>
        </div>
      </div>
      <div className="rounded-xl shadow  p-4" >
        <div className="flex items-center border border-gray-200 rounded-xl gap-2 mb-4" style={{ background: COLORS.books.b3 }}>
          <img src="src/assets/profile/Container (2).png" alt="icon" />
          <h2 className="font-semibold">Activity Summary</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">

          <div className="rounded-xl p-4 border border-blue-200" style={{ background: COLORS.books.b1 }}>
            <p className="text-sm text-gray-500">Books Added</p>
            <h2 className="text-2xl font-bold text-blue-600">8</h2>
          </div>

          <div className="rounded-xl p-4 border border-green-200" style={{ background: COLORS.books.b1 }}>
            <p className="text-sm text-gray-500">Total Activities</p>
            <h2 className="text-2xl font-bold text-green-600">4</h2>
          </div>

          <div className="rounded-xl p-4 border border-purple-200" style={{ background: COLORS.books.b3 }}>
            <p className="text-sm text-gray-500">Today's Activities</p>
            <h2 className="text-2xl font-bold text-purple-600">3</h2>
          </div>

          <div className="rounded-xl p-4 border border-orange-200 bg-orange-50">
            <p className="text-sm text-gray-500">Last Active</p>
            <h2 className="text-sm font-semibold text-orange-600">
              Jan 28, 2026
            </h2>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Profile;
