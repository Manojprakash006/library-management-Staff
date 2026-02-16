import React from "react";
import { COLORS, FONT } from "../../constant/Constant";

interface Activity {
  id: number;
  title: string;
  description: string;
  time: string;
  referenceId: string;
}

const activities: Activity[] = [
  {
    id: 1,
    title: "Added new book: Clean Code (ID: 101)",
    description: "Reference ID: 101",
    time: "Jan 28, 2026, 10:59 AM",
    referenceId: "101",
  },
  {
    id: 2,
    title: "Added new book: The Pragmatic Programmer (ID: 102)",
    description: "Reference ID: 102",
    time: "Jan 28, 2026, 10:59 AM",
    referenceId: "102",
  },
  {
    id: 3,
    title: "Added new book: Design Patterns (ID: 103)",
    description: "Reference ID: 103",
    time: "Jan 28, 2026, 10:59 AM",
    referenceId: "103",
  },
  {
    id: 4,
    title: "Recorded in-library reading for Member 1 - Book: National Geographic Magazine",
    description: "Reference ID: RL001",
    time: "Jan 27, 2026, 5:30 AM",
    referenceId: "RL001",
  },
];

const Activity: React.FC = () => {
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
          <h2 className="text-2xl font-bold text-blue-600">4</h2>
        </div>

        <div className="border border-green-200 rounded-xl p-4 text-center" style={{background: COLORS.books.b1}}>
          <p className="text-sm text-gray-600">Today's Activities</p>
          <h2 className="text-2xl font-bold text-green-600">3</h2>
        </div>

        <div className="border border-purple-200 rounded-xl p-4 text-center" style={{background: COLORS.books.b3}}>
          <p className="text-sm text-gray-600">Last Activity</p>
          <h2 className="text-sm font-semibold " style={{color: COLORS.books.b9}}>
            Jan 28, 2026, 10:59 AM
          </h2>
        </div>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="border border-purple-200 rounded-xl p-4 shadow-sm" style={{background: COLORS.books.b11}}
          >
            <div className="flex items-start gap-4">
              <div className="  flex items-center justify-center rounded-full font-bold">
        <img src="src\assets\activity\Container (2).png" className="w-10 h-10" />
              </div>
              <div className="flex-1">
                <span className="text-xs  px-2 py-1 border border-purple-200 rounded-xl" style={{background:COLORS.books.b2}}>
                  ADD BOOK
                </span>

                <h3 className="font-semibold mt-1">{activity.title}</h3>
                <p className="text-sm text-gray-500">
                  {activity.description}
                </p>
              </div>
              <div className="text-xs text-gray-400">
                {activity.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Activity;
