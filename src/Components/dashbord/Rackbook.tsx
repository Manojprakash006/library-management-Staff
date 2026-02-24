import React, { useState } from "react";
import Issueddetail from "../book/Issueddetail";
import AvailableBookDetails from "./Availablebookdetail";

type Props = {
  onClose: () => void;
};

function Rackbook({ onClose }: Props) {
  const [showissued, setShowissued] = useState(false);
  const [issueddetailOpen, setIssueddetailOpen] = useState(false);

  return (
    <div className="fixed inset-0 flex justify-center items-center px-2 sm:px-4">
      <div className="bg-white rounded-2xl w-full sm:w-[90%] md:w-[700px] p-4 sm:p-6 border border-gray-100 max-h-[90vh] overflow-y-auto">
   <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold">
              Books in Rack 04 - Main Hall
            </h2>
            <p className="text-xs sm:text-sm text-gray-500">
              5 book(s) in this rack
            </p>
          </div>
          <button className="text-xl text-gray-500" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="border border-gray-200 rounded-xl p-3 sm:p-4 mb-4 flex justify-between items-center gap-2">
          <div className="flex-1">
            <h3 className="font-semibold text-sm sm:text-base">
              Introduction to Algorithms
            </h3>
            <p className="text-xs sm:text-sm text-gray-500">
              by Thomas H. Cormen
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="border border-gray-300 px-3 py-1 rounded-full text-xs">
                Computer Science
              </span>
              <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs">
                issued
              </span>
            </div>
          </div>
          <button
            className="border border-gray-300 p-2 rounded-lg"
            onClick={() => setIssueddetailOpen(true)} >
            <img
              src="src/assets/book/Icon (1).png"
              alt=""
              className="w-5 h-5 sm:w-6 sm:h-6"/>
          </button>
        </div>
        <div className="border border-gray-200 rounded-xl p-3 sm:p-4 mb-4 flex justify-between items-center gap-2">
          <div className="flex-1">
            <h3 className="font-semibold text-sm sm:text-base">
              The Pragmatic Programmer
            </h3>
            <p className="text-xs sm:text-sm text-gray-500">
              by Andrew Hunt, David Thomas
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="border border-gray-300 px-3 py-1 rounded-full text-xs">
                Computer Science
              </span>
              <span className="border border-gray-300 px-3 py-1 rounded-full text-xs">
                Shelf B2
              </span>
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs">
                available
              </span>
            </div>
          </div>
          <button
            className="border border-gray-300 p-2 rounded-lg"
            onClick={() => setShowissued(true)} >
            <img
              src="src/assets/book/Icon (1).png"
              alt=""
              className="w-5 h-5 sm:w-6 sm:h-6"/>
          </button>
        </div>
        <div className="border border-gray-200 rounded-xl p-3 sm:p-4 mb-4 flex justify-between items-center gap-2">
          <div className="flex-1">
            <h3 className="font-semibold text-sm sm:text-base">
              Design Patterns
            </h3>
            <p className="text-xs sm:text-sm text-gray-500">
              by Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="border border-gray-300 px-3 py-1 rounded-full text-xs">
                Computer Science
              </span>
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs">
                available
              </span>
            </div>
          </div>
          <button
            className="border border-gray-300 p-2 rounded-lg"
            onClick={() => setShowissued(true)}>
            <img
              src="src/assets/book/Icon (1).png"
              alt=""
              className="w-5 h-5 sm:w-6 sm:h-6"/>
          </button>
        </div>
        {showissued && (
          <AvailableBookDetails onClose={() => setShowissued(false)} />  )}
        {issueddetailOpen && (
          <Issueddetail onClose={() => setIssueddetailOpen(false)} /> )}
      </div>
    </div>
  );
}
export default Rackbook;