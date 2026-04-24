import React, { useEffect, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { COLORS, FONT } from "../../constant/Constant";
import { fetchMyActivityLogs } from "../../store/features/activityLogs/activityLogsThunks";
import { type RootState, type AppDispatch } from "../../store/store";

const Activity: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { totalActivitiesBooksAdded, todaysActivitiesBooksAdded, recentActivities, isLoading, error } = useSelector(
    (state: RootState) => state.activityLogs
  );

  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (!hasFetchedRef.current) {
      dispatch(fetchMyActivityLogs());
      hasFetchedRef.current = true;
    }
  }, [dispatch]);
  
  const todaysCount = useMemo(() => {
    if (!Array.isArray(recentActivities)) return 0;

    const todayStr = new Date().toDateString();

    return recentActivities.filter((activity) => {
      if (!activity?.date) return false;

      const activityStr = new Date(activity.date).toDateString();
      return activityStr === todayStr;
    }).length;
  }, [recentActivities]);

  if (isLoading) {
    return (
      <div className="p-4 min-h-screen" style={{ fontFamily: FONT.f1 }}>
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 min-h-screen" style={{ fontFamily: FONT.f1 }}>
        <div className="flex items-center justify-center h-64">
          <div className="text-red-500">Error: {error}</div>
        </div>
      </div>
    );
  }


  return (
    <div className="p-4  min-h-screen" style={{ fontFamily: FONT.f1 }}>
      <div className="rounded-xl  mb-4" style={{ background: COLORS.books.b8 }}>
        <div className=" center mb-4 justify-items-center  flex">
          <div className=" text-white p-2 rounded-lg "><img src="src\assets\activity\activityicon2.png" alt="" /></div>
          <div>
            <h1 className="font-semibold text-lg p-2 ">My Activity Logs</h1>
            <p className="text-sm text-gray-600">
              All your actions are automatically logged here (Read-only)
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6" >
        <div className="border border-blue-200 rounded-xl p-4 text-center" style={{background: COLORS.books.b1}}>
          <p className="text-sm text-gray-600">Total Activities</p>
          <h2 className="text-2xl font-bold text-blue-600">{recentActivities.length}</h2>
        </div>

        <div className="border border-green-200 rounded-xl p-4 text-center" style={{background: COLORS.books.b1}}>
          <p className="text-sm text-gray-600">Today's Activities</p>
          <h2 className="text-2xl font-bold text-green-600">{todaysCount}</h2>
        </div>

        <div className="border border-purple-200 rounded-xl p-4 text-center" style={{background: COLORS.books.b3}}>
          <p className="text-sm text-gray-600">Last Activity</p>
          <h2 className="text-sm font-semibold " style={{color: COLORS.books.b9}}>
            {recentActivities && recentActivities.length > 0
              ? new Date(recentActivities[0].date).toLocaleTimeString([], {
                day: "2-digit",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })
              : "No activity yet"}
          </h2>
        </div>
      </div>
      <div className="space-y-4">
        {!recentActivities || recentActivities.length === 0 ? (
          <div className="text-center text-gray-500 py-8">No activities found</div>
        ) : (
          recentActivities.map((activity, index) => (
            <div
              key={activity.referenceId + index}
              className="border border-purple-200 rounded-xl p-4 shadow-sm" style={{background: COLORS.books.b11}}
            >
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center rounded-full font-bold">
                  <img src="src\assets\activity\Container (2).png" className="w-10 h-10" />
                </div>
                <div className="flex-1">
                  <span className="text-xs px-2 py-1 border border-purple-200 rounded-xl" style={{background:COLORS.books.b2}}>
                    {activity.action}
                  </span>
                  <h3 className="font-semibold mt-1">{activity.description}</h3>
                  <p className="text-sm text-gray-500">
                    Reference ID: {activity.referenceId}
                  </p>
                </div>
                <div className="text-xs text-gray-400">
                  {new Date(activity.date).toLocaleTimeString([], {
                    day: "2-digit",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Activity;
