import React, { useState } from "react";
import { COLORS, FONT } from "../../constant/Constant";
import Rackbook from "../../Components/dashbord/Rackbook";

interface Rack {
  id: number;
  name: string;
  used: number;
  capacity: number;
  location: string;
}

const rackData: Rack[] = [
  { id: 1, name: "Rack 01", used: 5, capacity: 50, location: "Main Hall" },
  { id: 2, name: "Rack 02", used: 5, capacity: 50, location: "Main Hall" },
  { id: 3, name: "Rack 03", used: 5, capacity: 50, location: "Main Hall" },
  { id: 4, name: "Rack 04", used: 5, capacity: 50, location: "Main Hall" },
  { id: 5, name: "Rack 05", used: 6, capacity: 50, location: "Main Hall" },
  { id: 6, name: "Rack 06", used: 5, capacity: 50, location: "Main Hall" },
  { id: 7, name: "Rack 07", used: 3, capacity: 50, location: "Main Hall" },
  { id: 8, name: "Rack 08", used: 3, capacity: 50, location: "Main Hall" },
];

const Rack: React.FC = () => {
  const [showRack, setShowRack] = useState(false);
  

  return (
    <div  
      className=" p-4 shadow"
      style={{ fontFamily: FONT.f1, background: COLORS.books.b4 }} >
      <div className=" py-4 border border-purple-200 rounded " style={{background:COLORS.books.b2}}>
        <div className="flex  items-center gap-2 mb-4">
        <img src="src/assets/racks/Container (1).png" className="w-12 h-12" />
        <div >
          <h2 className="font-semibold">Rack & Shelf Management</h2>
          <p className="text-sm text-gray-500">View and manage book placement in racks</p>
        </div>
      </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4">
        {rackData.map((rack) => {
          const percentage = (rack.used / rack.capacity) * 100;

          return (
            <div
              key={rack.id} onClick={() => setShowRack(true)}
              className="relative border border-gray-300 rounded-xl p-4 cursor-pointer"
              style={{  background: `linear-gradient(90deg, ${COLORS.books.b1} 0%, ${COLORS.books.b2} 100%)`, }} >
              <div className="absolute top-3 right-3">
                <img src="src/assets/racks/Container (2).png"
                  className="w-10 h-10"/>
              </div>
              <h3 className="font-semibold text-lg">{rack.name}</h3>
              <h1 className="text-4xl font-bold text-indigo-600 mt-2">
                {rack.used}
              </h1>
              <p className="text-sm text-gray-500">
                / {rack.capacity} capacity
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                <div
                  className="bg-purple-500 h-2 rounded-full"
                  style={{ width: `${percentage}%` }} ></div>
              </div>
              <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
                <img  src="src\assets\profile\Icon (3).png"
                  className="w-4 h-4"/>
                <span>{rack.location}</span>
              </div>
            </div>
          );
        })}
      </div>
{showRack && <Rackbook onClose={() => setShowRack(false)} />}

      
    </div>
  );
};

export default Rack;
