import React, { useState } from "react";
import { COLORS, FONT } from "../../constant/Constant";
import BookDetails from "../../Components/dashbord/Bookdetail";
import Rackbook from "../../Components/dashbord/Rackbook";

const Dashboard: React.FC = () => {
const [openBookDetails, setOpenBookDetails] = useState(false);
const [showRack, setShowRack] = useState(false);


  return (
    
    <div className="p-6 bg-gray-100 min-h-screen" style={{ fontFamily: FONT.f1 }}>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div className="text-white p-5 rounded-xl shadow flex justify-between items-center"
          style={{ background: `linear-gradient(90deg, ${COLORS.Dashboard.primary} 0%, ${COLORS.Dashboard.secondry} 100%)` }}>
          <div>
            <h3 className="text-sm">Total Books</h3>
            <h1 className="text-3xl font-bold mt-2">37</h1>
            <p className="text-xs mt-2">In Library Collection</p>
          </div>
          <div>
            <img src="src/assets/dashbordicon/Container (1).png" className="w-12 h-12" />
          </div>
        </div>

        <div className="text-white p-5 rounded-xl shadow flex justify-between items-center"
          style={{ background: `linear-gradient(90deg, ${COLORS.Dcard2.primary} 0%, ${COLORS.Dcard2.secondry} 100%)` }}>
          <div>
            <h3 className="text-sm">Available Books</h3>
            <h1 className="text-3xl font-bold mt-2">30</h1>
            <p className="text-xs mt-2">Ready for Circulation</p>
          </div>
          <div>
            <img src="src/assets/dashbordicon/Container (2).png" className="w-12 h-12" />
          </div>
        </div>

        <div className="text-white p-5 rounded-xl shadow flex justify-between items-center"
          style={{ background: `linear-gradient(90deg, ${COLORS.Dcard3.primary} 0%, ${COLORS.Dcard3.secondry} 100%)` }}>
          <div>
            <h3 className="text-sm">Issued Books</h3>
            <h1 className="text-3xl font-bold mt-2">7</h1>
            <p className="text-xs mt-2">Currently Borrowed</p>
          </div>
          <div>
            <img src="src/assets/dashbordicon/Container (3).png" className="w-12 h-12" />
          </div>
        </div>

        <div className="text-white p-5 rounded-xl shadow flex justify-between items-center"
          style={{ background: `linear-gradient(90deg, ${COLORS.cDcard4.primary} 0%, ${COLORS.cDcard4.secondry} 100%)` }}>
          <div>
            <h3 className="text-sm">Today's Activities</h3>
            <h1 className="text-3xl font-bold mt-2">3</h1>
            <p className="text-xs mt-2">Tasks Completed</p>
          </div>
          <div>
            <img src="src/assets/dashbordicon/Container (4).png" className="w-12 h-12" />
          </div>
        </div>

      </div>
     <div
  className="mt-6 rounded-xl shadow p-3 sm:p-4"
  style={{ background: COLORS.books.b1 }}
>
  {/* Header */}
  <div
    className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 rounded-xl p-3 sm:p-4 border border-gray-300 gap-3"
    style={{
      background: `linear-gradient(90deg, ${COLORS.books.b1} 0%, ${COLORS.books.b2} 100%)`,
    }}
  >
    <div className="flex items-center gap-3">
      <img src="src/assets/book/Container (1).png" className="w-10 h-10 sm:w-12 sm:h-12" />
      <div>
        <h2 className="font-semibold text-base sm:text-lg">Books Added Today</h2>
        <p className="text-xs sm:text-sm text-gray-500">3 book(s) added today</p>
      </div>
    </div>
    <button
      className="text-white px-3 py-1 rounded text-xs sm:text-sm"
      style={{
        background: `linear-gradient(90deg, ${COLORS.Dashboard.primary} 0%, ${COLORS.Dashboard.secondry} 100%)`,
      }}
    >
      New Arrivals
    </button>
  </div>

  {/* List */}
  <div
    className="space-y-4"
    style={{
      background: `linear-gradient(90deg, ${COLORS.books.b1} 0%, ${COLORS.books.b2} 100%)`,
    }}
  >
    {/* Item 1 */}
    <div className="border border-gray-300 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
      <div className="flex gap-3">
        <img src="src/assets/book/Container (2).png" className="w-8 h-8 sm:w-9 sm:h-9" />
        <div>
          <h3 className="font-semibold text-sm sm:text-base">Clean Code</h3>
          <p className="text-xs sm:text-sm text-gray-500">by Robert C. Martin</p>
          <div className="flex flex-wrap gap-2 mt-2 text-[10px] sm:text-xs">
            <span className="border px-2 py-1 border-gray-300">Rack 03 / Shelf A1</span>
            <span className="px-2 py-1 border border-gray-300">Computer Science</span>
          </div>
        </div>
      </div>
      <button
        onClick={() => setOpenBookDetails(true)}
        className="border border-gray-300 px-3 py-1 rounded"
      >
        <img src="src/assets/book/Icon (1).png" className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
    </div>

    {/* Item 2 */}
    <div className="border border-gray-300 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
      <div className="flex gap-3">
        <img src="src/assets/book/Container (2).png" className="w-8 h-8 sm:w-9 sm:h-9" />
        <div>
          <h3 className="font-semibold text-sm sm:text-base">The Pragmatic Programmer</h3>
          <p className="text-xs sm:text-sm text-gray-500">
            by Andrew Hunt, David Thomas
          </p>
          <div className="flex flex-wrap gap-2 mt-2 text-[10px] sm:text-xs">
            <span className="border border-gray-300 px-2 py-1 rounded">
              Rack 04 / Shelf B2
            </span>
            <span className="border border-gray-300 px-2 py-1 rounded">
              Computer Science
            </span>
          </div>
        </div>
      </div>
      <button
        onClick={() => setOpenBookDetails(true)}
        className="border border-gray-300 px-3 py-1 rounded"
      >
        <img src="src/assets/book/Icon (1).png" className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
    </div>

    {/* Item 3 */}
    <div className="border border-gray-300 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
      <div className="flex gap-3">
        <img src="src/assets/book/Container (2).png" className="w-8 h-8 sm:w-9 sm:h-9" />
        <div>
          <h3 className="font-semibold text-sm sm:text-base">Design Patterns</h3>
          <p className="text-xs sm:text-sm text-gray-500">
            by Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides
          </p>
          <div className="flex flex-wrap gap-2 mt-2 text-[10px] sm:text-xs">
            <span className="border px-2 py-1 border-gray-300">Rack 04</span>
            <span className="border px-2 py-1 border-gray-300">
              Computer Science
            </span>
          </div>
        </div>
      </div>
      <button
        onClick={() => setOpenBookDetails(true)}
        className="border border-gray-300 px-3 py-1 rounded"
      >
        <img src="src/assets/book/Icon (1).png" className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
    </div>
  </div>
</div>
      <div className="mt-6  grid  grid-cols-1 lg:grid-cols-2 gap-5">

  <div   className="border border-gray-200 rounded-xl  bg-white " >

    <div  className="rounded-xl flex border border-gray-200 p-4 shadow gap-2 mb-4" style={{ background: `linear-gradient(90deg, ${COLORS.books.b3} 100%, ${COLORS.books.b1} 80%)` }} >
      <img src="src/assets/activity/Container (1).png" className="w-10 h-10" />
      <div>
        <h2 className="font-bold">My Recent Activities</h2>
        <p className="text-sm text-gray-500">Your last 10 actions</p>
      </div>
    </div>
    <div className="space-y-10  gap-3 mb-4 px-4  py-5" >

      <div className="border border-gray-300 rounded-xl    p-5 flex gap-3 mb-4" style={{ background: `linear-gradient(90deg, ${COLORS.books.b3} 100%, ${COLORS.books.b1} 80%)` }} >
        <img src="src/assets/activity/Container (2).png" className="w-8 h-8" />
        <div>
          <h3 className="font-semibold text-sm">Added new book: Clean Code (ID: 101)</h3>
          <p className="text-xs text-gray-500">Jan 28, 2026, 10:27 AM</p>
        </div>
      </div>

      <div className="border border-gray-300 rounded-xl p-5 flex mb-4 gap-3" style={{ background: `linear-gradient(90deg, ${COLORS.books.b3} 100%, ${COLORS.books.b1} 80%)` }}>
        <img src="src/assets/activity/Container (2).png" className="w-8 h-8" />
        <div>
          <h3 className="font-semibold text-sm">Added new book: The Pragmatic Programmer (ID: 102)</h3>
          <p className="text-xs text-gray-500">Jan 28, 2026, 10:27 AM</p>
        </div>
      </div>

      <div className="border border-gray-300 rounded-xl p-5 flex gap-3 mb-4" style={{ background: `linear-gradient(90deg, ${COLORS.books.b3} 100%, ${COLORS.books.b1} 80%)` }}>
        <img src="src/assets/activity/Container (3).png" className="w-8 h-8" />
        <div>
          <h3 className="font-semibold text-sm">Added new book: Design Patterns (ID: 103)</h3>
          <p className="text-xs text-gray-500">Jan 28, 2026, 10:27 AM</p>
        </div>
      </div>

      <div className="border border-gray-300 rounded-xl p-5 flex gap-3" style={{ background: `linear-gradient(90deg, ${COLORS.books.b3} 100%, ${COLORS.books.b1} 80%)` }}>
        <img src="src/assets/activity/Container (3).png" className="w-8 h-8" />
        <div>
          <h3 className="font-semibold text-sm">Book: National Geographic Magazine</h3>
          <p className="text-xs text-gray-500">Jan 27, 2026, 5:30 AM</p>
        </div>
      </div>

    </div>
  </div>
  <div className="rounded-xl bg-white shadow"   >
    <div className="flex p-4 gap-2 "  style={{ background: COLORS.books.b1 }}>
      <img src="src/assets/racks/Container (1).png" className="w-10 h-10" />
      <div>
        <h2 className="font-semibold">Rack Distribution</h2>
        <p className="text-sm text-gray-500">Quick Rack Overview</p>
      </div>
    </div>
    <div className="grid grid-cols-1 bg-white p-4 sm:grid-cols-2 gap-3" >

  {["Rack 01", "Rack 02", "Rack 03", "Rack 04"].map((rack) => (
    <div
      key={rack}
          onClick={() => setShowRack(true)}

      className="relative border border-gray-300 rounded-xl p-4"
      style={{ background: `linear-gradient(90deg, ${COLORS.books.b1} 0%, ${COLORS.books.b2} 100%)` }}>

      <div className="absolute top-3 right-3 ">
        <img
          src="src/assets/racks/Container (2).png"
          className="w-10 h-10 "/>
      </div>

      <h3 className="font-semibold text-lg">Rack 01</h3>
      <h1 className="text-4xl font-bold text-indigo-600 mt-2">5</h1>
      <p className="text-sm text-gray-500">/ 50 capacity</p>
      <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
        <div className="bg-purple-500 h-2 rounded-full w-[10%]"></div>
      </div>
      <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
 <img  src="src\assets\profile\Icon (3).png"
                  className="w-4 h-4"/>        <span>Main Hall</span>
      </div>

    </div>
  ))}

</div>

  </div>

</div>

{openBookDetails && (
  <BookDetails onClose={() => setOpenBookDetails(false)} />)}
{showRack && <Rackbook onClose={() => setShowRack(false)} />}


    </div>
  );
};

export default Dashboard;
