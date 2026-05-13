import React from "react";
import { FONT } from "../../constant/Constant";

type Props = {
  onClose: () => void;
};

const BookAvailableDetails: React.FC<Props> = ({ onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black/30 flex flex-wrap justify-center items-center overflow-hidden"
      style={{ fontFamily: FONT.f1 }}
    >
      <div className="bg-white rounded-2xl w-[650px] p-6">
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
            <p className="font-semibold">32</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Location</p>
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs">
              Available
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-500">Title</p>
            <p className="font-semibold">The Hobbit</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Category</p>
            <p className="font-semibold">Kids</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Author</p>
            <p className="font-semibold">J.R.R. Tolkien</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Publisher</p>
            <p className="font-semibold">Mariner Books</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">ISBN</p>
            <p className="font-semibold">978-0-547-92822-7</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Publish Year</p>
            <p className="font-semibold">2012</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Rack Number</p>
            <p className="font-semibold">08</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Shelf Number</p>
            <p className="font-semibold">B1</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Book Type</p>
            <p className="font-semibold">Issue</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Condition</p>
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs">
              Good
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-500">Date Added</p>
            <p className="font-semibold">January 5th, 2025</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Added By</p>
            <p className="font-semibold">STAFF002</p>
          </div>
        </div>
        <div className="mt-6">
          <p className="text-sm text-gray-500">Description</p>
          <p className="font-semibold text-sm mt-1">
            The enchanting prequel to The Lord of the Rings, following Bilbo
            Baggins on his unexpected adventure.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookAvailableDetails;
