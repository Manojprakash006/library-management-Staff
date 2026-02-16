import React, { useState } from 'react'
import { COLORS, FONT } from '../../constant/Constant';

const Reading = () => {
  
  const [memberId, setMemberId] = useState("");
  const [bookId, setBookId] = useState("");
  return (
    <div className="p-6 min-h-screen" style={{ fontFamily: FONT.f1 }}>
      <div className=" mx-auto space-y-6">
       
        <div className=" border border-purple-100 flex  rounded-lg p-4" style={{background:COLORS.books.b2}}>
          <div  >
          <img src="src\assets\book\Readingicon.png" alt="" />
          </div>
         <div>
           <h1 className="text-lg font-bold ">
            In-Library Reading Entry
          </h1>
          <p className="text-sm ">
            Record reference book reading inside the library
          </p>
         </div>
        </div>
        <div className="bg-white rounded-lg border border-purple-200 p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Member ID *
            </label>
            <div className="flex gap-2" style={{background:COLORS.books.b4}}>
              <input
                type="text"
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                placeholder="Enter Member ID"
                className="w-full  rounded border border-purple-100 px-3 py-2 text-sm" />
              <button className="  px-4 rounded-lg" style={{ background: `linear-gradient(90deg, ${COLORS.search.s1} 0%, ${COLORS.search.s2} 100%)` }}>
                Search
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1" >
              Book ID *
            </label>
            <div className="flex gap-2" style={{background:COLORS.books.b4}}>
              <input type="text"
                value={bookId}
                onChange={(e) => setBookId(e.target.value)}
                placeholder="Enter Book ID"
                className="w-full border border-purple-100 rounded px-3 py-2 text-sm"/>
              <button className="  px-4 rounded-lg" style={{ background: `linear-gradient(90deg, ${COLORS.search.s1} 0%, ${COLORS.search.s2} 100%)` }}>
              Search
              </button>
            </div>
          </div>
        </div>
        <div className="bg-purple-100 border border-purple-300 rounded-lg p-4" style={{background:COLORS.books.b2}}>
          <h2 className="font-bold text-xl mb-3">
            Recent In-Library Reading Logs
          </h2>
          <div className=" border border-purple-200 rounded-xl p-3 mb-3 " style={{background:COLORS.books.b7}}>
            <h3 className="font-semibold font-lg">Arun Kumar</h3>
            <p className="text-sm text-gray-600">
              National Geographic Magazine - Jan 2025
            </p>
            <div className="text-xs text-gray-500 mt-1 flex gap-4">
              <p>Jan 27, 2025 </p>
               <p>10:00 AM   12:00 PM </p>
                <p className=' border border-gray-200 roundes-xl'>STAFF001</p>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Member read magazine in reading area
            </p>
          </div>
          <div className=" border border-purple-200 rounded p-3 mb-3" style={{background:COLORS.books.b7}}>
            <h3 className="font-semibold">Priya Sharma</h3>
            <p className="text-sm text-gray-600">
              Time Magazine - Jan 2025
            </p>
            <div className="text-xs text-gray-500 mt-1 flex gap-4">
              <p>Jan 27, 2025 </p>
               <p>10:00 AM   12:00 PM </p>
                <p className=' border border-gray-200 rounded-xl '>STAFF001</p>
            </div>
          </div>
          <div className=" border border-purple-200 rounded p-3" style={{background:COLORS.books.b7}}>
            <h3 className="font-semibold">Rajesh Verma</h3>
            <p className="text-sm text-gray-600">
              A Brief History of Time
            </p>
            <div className="text-xs text-gray-500 mt-1 flex gap-4">
              <p>Jan 27, 2025 </p>
               <p>10:00 AM   12:00 PM </p>
                <p className=' border border-gray-200 rounded-xl '>STAFF001</p>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Reference reading for research project
            </p>
          </div>
        </div>

      </div>
    </div>  )
}

export default Reading

