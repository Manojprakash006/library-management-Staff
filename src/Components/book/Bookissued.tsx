import React from "react";
import { FONT } from "../../constant/Constant";

type Props = {
  onClose: () => void;
};

const BookIssuedDetails: React.FC<Props> = ({ onClose }) => {
  return (
     <div
          className="fixed inset-0 bg-black/30 flex justify-center items-center px-2 sm:px-4"
          style={{ fontFamily: FONT.f1 }} >
          <div className="bg-white rounded-2xl w-full sm:w-[90%] md:w-[600px] p-4 sm:p-6 max-h-[90vh] overflow-y-auto">
          
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-3">
            <div className="p-2 rounded-xl">
              <img
                src="src/assets/book/Container (2).png"
                alt=""
                className="w-10 h-10 sm:w-auto sm:h-auto"
              />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold">Book Details</h2>
              <p className="text-xs sm:text-sm text-gray-500">
                Complete information about the selected book
              </p>
            </div>
          </div>

          <button onClick={onClose} className="text-lg">
            ✕
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-10 mt-6">
          <div>
            <p className="text-xs sm:text-sm text-gray-500">Book ID</p>
            <p className="font-semibold text-sm sm:text-base">34</p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Location</p>
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-[10px] sm:text-xs">
              Available
            </span>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Title</p>
            <p className="font-semibold text-sm sm:text-base">
              The Art of Computer Programming, Vol. 1
            </p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Category</p>
            <p className="font-semibold text-sm sm:text-base">
              Computer Science
            </p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Author</p>
            <p className="font-semibold text-sm sm:text-base">
              Donald E. Knuth
            </p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Publisher</p>
            <p className="font-semibold text-sm sm:text-base">
              Addison-Wesley
            </p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">ISBN</p>
            <p className="font-semibold text-sm sm:text-base">
              978-0-201-89683-1
            </p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Publish Year</p>
            <p className="font-semibold text-sm sm:text-base">1997</p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Edition</p>
            <p className="font-semibold text-sm sm:text-base">3rd</p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Rack Number</p>
            <p className="font-semibold text-sm sm:text-base">03</p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Shelf Number</p>
            <p className="font-semibold text-sm sm:text-base">A5</p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Book Type</p>
            <p className="font-semibold text-sm sm:text-base">Reference</p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Condition</p>
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-[10px] sm:text-xs">
              Needs-Repair
            </span>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Date Added</p>
            <p className="font-semibold text-sm sm:text-base">
              January 15th, 2025
            </p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Added By</p>
            <p className="font-semibold text-sm sm:text-base">STAFF003</p>
          </div>
        </div>
        <div className="mt-6">
          <p className="text-xs sm:text-sm text-gray-500">Description</p>
          <p className="font-semibold text-sm sm:text-base mt-1">
            Fundamental algorithms covering basic concepts, information
            structures, and random numbers.
          </p>
        </div>

        <div className="mt-4">
          <p className="text-xs sm:text-sm text-gray-500">Condition Remarks</p>
          <p className="font-semibold text-sm sm:text-base mt-1">
            Binding loose, needs professional repair
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookIssuedDetails;