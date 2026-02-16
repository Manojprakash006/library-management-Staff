import React, { useState } from 'react'
import { COLORS ,FONT } from '../../constant/Constant'
// import BookIssuedDetails from '../../Components/book/Bookissued';
import BookAvailableDetails from '../../Components/dashbord/Bookavailable';
import Issueddetail from '../../Components/book/Issueddetail';
const Books = () => {
  // const [showissued, setShowissued] = useState(false);
  const [Bookavailabledetail,setBookavailabledetail]=useState(false);
  // const [Bookissuedetail,setBookissuedetail]=useState(false);
  const [issueddetailOpen,setIssueddetailOpen]=useState(false);

  // const []
  return (
    <div className="p-6  min-h-screen" style={{ fontFamily: FONT.f1 }}>
      <div className="p-4 rounded-xl mb-4 flex justify-between items-center" style={{ background: `linear-gradient(90deg, ${COLORS.books.b1} 90%, ${COLORS.books.b2} 10%)` }} >
        <div>
          <h2 className="font-bold text-lg">Books Added Today</h2>
          <p className="text-sm text-gray-500">3 book(s) added today</p>
        </div>
        <button className="bg-purple-600 text-white px-3 py-1 rounded text-sm">
          New Arrivals
        </button>
      </div>
      <div className="bg-white p-6 rounded-xl shadow">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" >

          <div >
            <label className="text-sm font-semibold" >Book ID *</label>
            <input className="w-full border border-gray-100 p-2 rounded" style={{ background: COLORS.books.b4 }} placeholder="e.g., B001" />
          </div>

          <div>
            <label className="text-sm font-semibold">Book Title *</label>
            <input className="w-full rounded p-2 border border-gray-100" style={{ background: COLORS.books.b4 }} placeholder="Enter book title" />
          </div>

          <div>
            <label className="text-sm font-semibold">Author *</label>
            <input className="w-full border p-2 border border-gray-100 " style={{ background: COLORS.books.b4 }} placeholder="Enter author name" />
          </div>

          <div>
            <label className="text-sm font-semibold">ISBN</label>
            <input className="border w-full p-2 border-gray-100 rounded" style={{ background: COLORS.books.b4 }} placeholder="e.g., 978-3-16-148410-0" />
          </div>

          <div>
            <label className="text-sm font-semibold">Publisher</label>
            <input className="w-full rounded p-2 border border-gray-100" style={{ background: COLORS.books.b4 }} placeholder="Enter publisher" />
          </div>

          <div>
            <label className="text-sm font-semibold">Publish Year</label>
            <input className="w-full p-2  border border-gray-100 p-2 rounded" style={{ background: COLORS.books.b4 }} placeholder="e.g., 2024" />
          </div>

          <div>
            <label className="text-sm font-semibold">Edition</label>
            <input className="w-full border border-gray-100 p-2 rounded" style={{ background: COLORS.books.b4 }} placeholder="e.g., 2nd" />
          </div>

     <div>
           <label className="text-sm font-semibold">Category *</label>
           <select className="w-full border border-gray-100 p-2 rounded">
          <option>Select category</option>
            <option>Computer Science</option>
             <option>Math</option>
            <option>Science</option>
          </select>
          </div>

          <div>
            <label className="text-sm font-semibold">Language</label>
            <input className="w-full border border-gray-100 p-2 rounded" style={{ background: COLORS.books.b4 }} placeholder="English" />
          </div>

          <div>
            <label className="text-sm font-semibold">Pages</label>
            <input className="w-full border border-gray-100 p-2 rounded" style={{ background: COLORS.books.b4 }} placeholder="e.g., 350" />
          </div>

          <div>
            <label className="text-sm font-semibold">Price (₹)</label>
            <input className="w-full border border-gray-100 p-2 rounded"style={{ background: COLORS.books.b4 }} placeholder="e.g., 499.00" />
          </div>

          <div>
            <label className="text-sm font-semibold" style={{ background: COLORS.books.b4 }}>Rack Number *</label>
            <select className="w-full border border-gray-100 p-2 rounded">
              <option>Select rack</option>
              <option>Rack 01</option>
              <option>Rack 02</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold" style={{ background: COLORS.books.b4 }}>Shelf Number</label>
            <input className="w-full border border-gray-100 p-2 rounded" placeholder="e.g., A1" />
          </div>

          <div>
            <label className="text-sm font-semibold">Book Type *</label>
            <div className="flex items-center gap-2 mt-2">
              <input type="checkbox"  style={{ background: COLORS.books.b4 }}/>
              <span>Issue Book (Home Borrowing)</span>
            </div>
          </div>

        </div>
        <div className="mt-4">
          <label className="text-sm font-semibold" style={{ background: COLORS.books.b4 }}>Condition *</label>
          <div className="flex items-center gap-2 mt-2">
            <input type="checkbox" checked />
            <span>Good</span>
          </div>
        </div>
        <div className="mt-4">
          <label className="text-sm font-semibold">Description</label>
          <textarea
            className="w-full border border-gray-100 p-2 rounded"
            placeholder="Enter book description (optional)"style={{ background: COLORS.books.b4 }} ></textarea>
        </div>
        <button className="w-full  text-white py-2 rounded mt-6" style={{ background: COLORS.books.b5 }}>
          + Add Book to Library
        </button>

      </div>
      <div className=" m-3" >

<div>
  <div className="flex    border border-gray-200  rounded-xl  items-start sm:items-center gap-3 mb-6" style={{ background: COLORS.books.b1 }}>
    <div className="text-white p-3 rounded-xl">
      <img src="src/assets/book/bookreed.png" alt="" className="w-15 h-15 " />
    </div>
    <div >
      <h1 className="text-xl font-bold">Add New Book</h1>
      <p className="text-sm text-gray-500">
        Enter complete book details to add to the library inventory
      </p>
    </div>
  </div>
  <div className="border border-blue-100  rounded-xl p-4 mb-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
    style={{ background: COLORS.books.b4 }}>

    <div className="flex gap-4 w-full">
      <div className="p-3 rounded-xl">
        <img src="src/assets/book/bookicon.png" alt="" className="w-10 h-10 sm:w-10 sm:h-10" />
      </div>

      <div className="flex-1">
        <h2 className="font-bold">Data Structures</h2>
        <p className="text-sm text-gray-500">by Robert Lafore</p>

        <div className="flex flex-wrap gap-2 mt-2 text-xs">
          <span className="border border-blue-200 px-2 py-1 rounded-full">ID: 1</span>
          <span className="border border-blue-200 px-2 py-1 rounded-full">Rack 03</span>
          <span className="border border-blue-200 px-2 py-1 rounded-full">Computer Science</span>
        </div>
      </div>
    </div>

    <div className="flex items-center gap-3 self-end sm:self-auto">
      <button className="bg-green-500 text-white px-2 py-1 rounded text-sm">
        Available
      </button>
      <div className="border border-gray-300 p-1 rounded-lg" onClick={() => setBookavailabledetail(true)}>
        <img src="src/assets/book/Icon (1).png" alt="" className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>
    </div>
  </div>
  <div className="border border-blue-100  rounded-xl p-4 mb-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
    style={{ background: COLORS.books.b4 }}>

    <div className="flex gap-4 w-full">
      <div className="p-3 rounded-xl">
        <img src="src/assets/book/bookicon.png" alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
      </div>

      <div className="flex-1">
        <h2 className="font-semibold">Operating Systems</h2>
        <p className="text-sm text-gray-500">by Abraham Silberschatz</p>

        <div className="flex flex-wrap gap-2 mt-2 text-xs">
          <span className="border border-blue-200 px-2 py-1 rounded-full">ID: 2</span>
          <span className="border border-blue-200 px-2 py-1 rounded-full">Rack 03</span>
          <span className="border border-blue-200 px-2 py-1 rounded-full">Computer Science</span>
        </div>
      </div>
    </div>

    <div className="flex items-center gap-3 self-end sm:self-auto">
      <button className="bg-red-500 text-white px-4 py-1 rounded text-sm">
        Issued
      </button>
      <div  className="border border-gray-300 p-1 rounded-lg" onClick={() => setIssueddetailOpen(true)}>
        <img src="src/assets/book/Icon (1).png" alt="" className=" w-5 h-5 sm:w-6 sm:h-6" />
      </div>
    </div>
  </div>
  <div className="border border-blue-200  rounded-xl p-4 mb-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
    style={{ background: COLORS.books.b4 }}>

    <div className="flex gap-4 w-full">
      <div className="p-3  rounded-xl">
        <img src="src/assets/book/bookicon.png" alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
      </div>

      <div className="flex-1">
        <h2 className="font-semibold">The Great Gatsby</h2>
        <p className="text-sm text-gray-500">by F. Scott Fitzgerald</p>

        <div className="flex flex-wrap gap-2 mt-2 text-xs">
          <span className="border border-blue-200   px-2 py-1 rounded-full">ID: 3</span>
          <span className="border border-blue-200 px-2 py-1 rounded-full">Rack 03</span>
          <span className="border border-blue-200 px-2 py-1 rounded-full">Computer Science</span>
        </div>
      </div>
    </div>

    <div className="flex items-center gap-3 self-end sm:self-auto">
      <button className="bg-green-500 text-white px-3 py-1 rounded text-sm">
        Available
      </button>
      <div className='border border-gray-300 p-1 rounded-lg' onClick={() => setBookavailabledetail(true)}>
        <img src="src/assets/book/Icon (1).png" alt="" className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>
    </div>
  </div>

</div>
  {issueddetailOpen && <Issueddetail onClose={() => setIssueddetailOpen(false)} />}
  {Bookavailabledetail && <BookAvailableDetails onClose={() => setBookavailabledetail(false)} />}

</div>

    </div>
  )
}

export default Books