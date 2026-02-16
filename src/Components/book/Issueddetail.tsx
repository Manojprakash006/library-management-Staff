import React from 'react'
import { FONT } from "../../constant/Constant";
type Props = {
  onClose: () => void;
};
const Issueddetail: React.FC<Props> = ({ onClose }) => {
  return (
<div
      className="fixed inset-0 bg-black/30 flex justify-center items-center"
      style={{ fontFamily: FONT.f1 }} >
      <div className="bg-white rounded-2xl w-[600px] p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-3">
            <div className="p-2 rounded-xl">
              <img src="src/assets/book/Container (2).png" alt="" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Book Details</h2>
              <p className="text-sm text-gray-500">
                Complete information about the selected book
              </p>
            </div>
          </div>

          <button onClick={onClose}>✕</button>
        </div>
        <div className="grid grid-cols-2 gap-y-4 gap-x-10 mt-6">
          <div>
            <p className="text-sm text-gray-500">Book ID</p>
            <p className="font-semibold">5</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Location</p>
            <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs">
              Issued
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-500">Title</p>
            <p className="font-semibold">Introduction to Algorithms</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Category</p>
            <p className="font-semibold">Computer Science</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Author</p>
            <p className="font-semibold">Thomas H. Cormen</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Publisher</p>
            <p className="font-semibold">MIT Press</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">ISBN</p>
            <p className="font-semibold">978-0-262-03384-8</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Rack Number</p>
            <p className="font-semibold">04</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Publish Year</p>
            <p className="font-semibold">2009</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Date Added</p>
            <p className="font-semibold">Mar 1st, 2026</p>
          </div>
        </div>
      </div>
    </div>  )
}

export default Issueddetail
