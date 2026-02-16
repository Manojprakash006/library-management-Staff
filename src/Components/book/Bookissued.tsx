import React from "react";
import { FONT } from "../../constant/Constant";

type Props = {
  onClose: () => void;
};

const BookIssuedDetails: React.FC<Props> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black/30 flex justify-center items-center"
      style={{ fontFamily: FONT.f1 }} >
<div className="bg-white rounded-2xl w-[650px] p-6 max-h-[90vh] overflow-y-auto">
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

          <button onClick={onClose}>X</button>
        </div>
        <div className="grid grid-cols-2 gap-y-4 gap-x-10 mt-6">
          <div>
            <p className="text-sm text-gray-500">Book ID</p>
            <p className="font-semibold">34</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Location</p>
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs">
              Available
            </span>
          </div>

          <div>
            <p className="text-sm text-gray-500">Title</p>
            <p className="font-semibold">
              The Art of Computer Programming, Vol. 1
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Category</p>
            <p className="font-semibold">Computer Science</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Author</p>
            <p className="font-semibold">Donald E. Knuth</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Publisher</p>
            <p className="font-semibold">Addison-Wesley</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">ISBN</p>
            <p className="font-semibold">978-0-201-89683-1</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Publish Year</p>
            <p className="font-semibold">1997</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Edition</p>
            <p className="font-semibold">3rd</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Rack Number</p>
            <p className="font-semibold">03</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Shelf Number</p>
            <p className="font-semibold">A5</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Book Type</p>
            <p className="font-semibold">Reference</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Condition</p>
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs">
              Needs-Repair
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-500">Date Added</p>
            <p className="font-semibold">January 15th, 2025</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Added By</p>
            <p className="font-semibold">STAFF003</p>
          </div>
        </div>
        <div className="mt-6">
          <p className="text-sm text-gray-500">Description</p>
          <p className="font-semibold text-sm mt-1">
            Fundamental algorithms covering basic concepts, information
            structures, and random numbers.
          </p>
        </div>
        <div className="mt-4">
          <p className="text-sm text-gray-500">Condition Remarks</p>
          <p className="font-semibold text-sm mt-1">
            Binding loose, needs professional repair
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookIssuedDetails;
