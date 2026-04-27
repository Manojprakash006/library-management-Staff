import React, { useEffect, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FONT, COLORS } from "../../constant/Constant";
import { fetchMyProfile } from "../../store/features/myProfile/myProfileThunks";
import { type RootState, type AppDispatch } from "../../store/store";

const Profile: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { profile, isLoading, error } = useSelector(
    (state: RootState) => state.myProfile
  );
  console.log("log from profile  :", profile);

  const hasFetchedRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!hasFetchedRef.current) {
      dispatch(fetchMyProfile());
      hasFetchedRef.current = true;
    }
  }, [dispatch]);

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const token = localStorage.getItem("staffToken");
    if(!token) {
      console.error("No token found");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:3000/library/members/staff/upload-profile-image", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      dispatch(fetchMyProfile());
    } catch (err) {
      console.error("Upload failed", err);
    }
  };

  const getInitials = (fullName: string) => {
    return fullName ? fullName.charAt(0).toUpperCase() : "?";
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const profileDetails = useMemo(() => {
    if (!profile) return [];
    return [
      { icon: "Icon (1).png", label: "Email", value: profile.email || "N/A" },
      { icon: "Icon (5).png", label: "Qualification", value: profile.qualification || "N/A" },
      { icon: "Icon (2).png", label: "Phone", value: profile.phone || "N/A" },
      { icon: "Icon (6).png", label: "Department", value: profile.department || "N/A" },
      { icon: "Icon (3).png", label: "Address", value: profile.address || "N/A" },
      { icon: "Icon (7).png", label: "Shift", value: profile.shift || "N/A" },
      { icon: "Icon (4).png", label: "Emergency Contact", value: profile.emergencyContact || "N/A" },
      { icon: "Icon (8).png", label: "Join Date", value: formatDate(profile.joinDate) },
    ];
  }, [profile]);

  if (isLoading) {
    return (
      <div className="p-6 min-h-screen" style={{ fontFamily: FONT.f1 }}>
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 min-h-screen" style={{ fontFamily: FONT.f1 }}>
        <div className="flex items-center justify-center h-64">
          <div className="text-red-500">Error: {error}</div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="p-6 min-h-screen" style={{ fontFamily: FONT.f1 }}>
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">No profile data found</div>
        </div>
      </div>
    );
  }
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
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center font-bold text-white"
                style={{ background: `linear-gradient(90deg, ${COLORS.header.h1} 0%, ${COLORS.header.h2} 50%, ${COLORS.header.h3} 100%)` }}>
                {profile.profileImage ? (
                  <img
                    src={`http://localhost:3012${profile.profileImage}`}
                    alt="profile"
                    className="w-20 h-20 rounded-full object-cover"
                  />
                ) : (
                  getInitials(profile.fullName)
                )}
              </div>

              <div className="absolute bottom-0 right-0 w-8 h-8"
                onClick={handleCameraClick}>
                <img src="src/assets/profile/Label.png" alt="camera" />
                <input 
                  type="file" 
                  accept="image/*" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  style={{ display: "none"}} />
              </div>
            </div>

            <h3 className="mt-4 font-semibold">{profile.fullName}</h3>
            <p className="text-sm text-gray-500">{profile.staffId}</p>

            <span className={`mt-2 text-white text-xs px-3 py-1 rounded-full ${profile.status === 'Active' ? 'bg-green-500' : 'bg-gray-500'}`}>
              {profile.status || "Unknown"}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 shadow bg-white">
          <div
            className="flex items-center gap-2 px-4 py-3  rounded-t-xl"
            style={{ background: COLORS.analytic.a1 }} >
            <img src="src/assets/analyticicon/Container (2).png" alt="icon" />
            <h2 className="font-semibold">Profile Details</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 text-sm">
            {profileDetails.map((item, index) => (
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
          <div className="rounded-xl p-4 border border-green-200" style={{ background: COLORS.books.b1 }}>
            <p className="text-sm text-gray-500">Total Activities</p>
            <h2 className="text-2xl font-bold text-green-600">{profile.totalActivities || 0}</h2>
          </div>

          <div className="rounded-xl p-4 border border-purple-200" style={{ background: COLORS.books.b3 }}>
            <p className="text-sm text-gray-500">Today's Activities</p>
            <h2 className="text-2xl font-bold text-purple-600">{profile.todaysActivities || 0}</h2>
          </div>

          <div className="rounded-xl p-4 border border-orange-200 bg-orange-50">
            <p className="text-sm text-gray-500">Last Active</p>
            <h2 className="text-sm font-semibold text-orange-600">
              {formatDate(profile.lastActive)}
            </h2>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Profile;
