import React from "react";
import { COLORS, FONT } from "../../constant/Constant";
interface Category {
  name: string;
  count: number;
}

interface Rack {
  name: string;
  used: number;
  total: number;
}

const categories: Category[] = [
  { name: "Computer Science", count: 10 },
  { name: "Science", count: 6 },
  { name: "Fiction", count: 5 },
  { name: "Kids", count: 5 },
  { name: "Non-Fiction", count: 5 },
  { name: "Engineering", count: 3 },
  { name: "Magazines", count: 2 },
  { name: "Reference", count: 1 },
];

const racks: Rack[] = [
  { name: "Rack 05", used: 6, total: 50 },
  { name: "Rack 01", used: 5, total: 50 },
  { name: "Rack 02", used: 5, total: 50 },
  { name: "Rack 03", used: 5, total: 50 },
  { name: "Rack 04", used: 5, total: 50 },
  { name: "Rack 08", used: 5, total: 50 },
  { name: "Rack 06", used: 3, total: 50 },
  { name: "Rack 10", used: 3, total: 50 },
];

const Analytics: React.FC = () => {
  return (
    <div className="p-6 min-h-screen grid grid-cols-1 md:grid-cols-2 gap-6" style={{ fontFamily: FONT.f1 }}>
      <div  className=" rounded-xl shadow p-4">
        <div className="flex items-center rounded-xl gap-2 mb-4"style={{ background: COLORS.analytic.a1 }} >
          <div className=" text-white p-2 " >
            <img src="src\assets\analyticicon\Container (1).png" alt="" />
          </div>
          <h2 className="font-semibold">Books by Category</h2>
        </div>

        <div className="space-y-3">
          {categories.map((cat) => (
            <div key={cat.name}>
              <div className="flex justify-between text-sm mb-1">
                <span>{cat.name}</span>
                <span className="text-gray-500">{cat.count} books</span>
              </div>
              <div className="w-full  h-2 rounded-full" style={{ background: COLORS.analytic.a2 }}>
                <div
                  className="h-2 rounded-full"
                  style={{ width: `${cat.count * 5}%`,
                background: COLORS.analytic.a3 }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className=" rounded-xl shadow p-4">
        <div className="flex items-center rounded-xl gap-2 mb-4" style={{ background: COLORS.analytic.a1 }} >
          <div className="text-white p-2 " >
            <img src="src\assets\analyticicon\Container (2).png" alt="" />
          </div>
          <h2 className="font-semibold">Rack Utilization</h2>
        </div>

        <div className="space-y-3">
          {racks.map((rack) => {
            const percent = (rack.used / rack.total) * 100;

            return (
              <div key={rack.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{rack.name}</span>
                  <span className="text-gray-500">
                    {rack.used} / {rack.total}
                  </span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <div
                    className=" h-2 rounded-full"
                    style={{ width: `${percent}%`, background: COLORS.analytic.a4 }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div  >
        <div className="flex rounded-xl items-center  mb-4" style={{ background: COLORS.analytic.a5 }}>
          <div className=" text-white p-2 ">
            <img src="src\assets\analyticicon\Container (3).png" alt="" />
          </div>
          <h2 className="font-semibold py-5">Books Status Distribution</h2>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center bg-green-50 p-3 rounded-lg">
           <div className="flex items-center gap-2">
            <img src="src\assets\analyticicon\Icon (1).png" alt="" />
             <div>
              <p className="font-medium">Available</p>
              <p className="text-sm text-gray-600">Ready to issue</p>
            </div>
           </div>
                
            <span className="text-green-600 font-bold text-xl">30</span>
          </div>

          <div className="flex justify-between items-center bg-orange-50 p-3 rounded-lg">
            <div className="flex items-center gap-2">              
           <img src="src\assets\analyticicon\Icon (2).png" alt="" />
            <div>
              <p className="font-medium">Issued</p>
              <p className="text-sm text-gray-600">Currently borrowed</p>
            </div>
            </div>
            <span className="text-orange-600 font-bold text-xl">7</span>
          </div>
        </div>
      </div>
      <div className="rounded-lg border border-gray-100">
        <div className="flex  rounded-xl justify-items-center   mb-4 bg-gray-100  ">
          <div className=" text-white p-2 ">
            <img src="src\assets\analyticicon\Container (5).png" alt="" />
          </div>
          <h2 className="font-semibold py-5 ">My Contribution</h2>
        </div>

        <div className="space-y-4 p-3">
          <div className="flex justify-between items-center bg-blue-50 p-3 rounded-lg">
            <div className="flex items-center gap-2" >
              
                <img src="src\assets\analyticicon\Icon (3).png" alt="" />

            <div>
              
              <p className="font-medium">Books Added</p>
              <p className="text-sm text-gray-600">Total contributions</p>
            </div>
            </div>
            <span className="text-blue-600 font-bold text-xl">8</span>
          </div>

          <div className="flex justify-between items-center bg-purple-50 p-3 rounded-lg">
            <div className="flex items-center gap-2">
              <img src="src\assets\analyticicon\Icon (4).png" alt="" />  

             <div>
              <p className="font-medium">Total Activities</p>
              <p className="text-sm text-gray-600">All time</p>
            </div>
            </div>
            
            <span className="text-purple-600 font-bold text-xl">4</span>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Analytics;
