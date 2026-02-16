import React from "react";
import { FONT } from "../../constant/Constant";
type Props = {
  onClose: () => void;
};

const BookDetails: React.FC<Props> = ({ onClose }) => {


  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center" style={{ fontFamily: FONT.f1 }}>
      <div className="bg-white rounded-2xl w-[600px] p-6" >
        <div className="flex justify-between items-start mb-4">
      <div className="flex gap-3">
       <div className=" text-white p-2 rounded-xl">
         <img src="src\assets\book\Container (2).png" alt="" />
         </div>
         <div>
            <h2 className="text-lg font-bold">Book Details</h2>
           <p className="text-sm text-gray-500">
          Complete information about the selected book  </p>
         </div>
         </div>

<button onClick={onClose}>✕</button>
        </div>
       <div className="grid grid-cols-2 gap-y-4 gap-x-10 mt-6">
       <div>
           <p className="text-sm text-gray-500">Book ID</p>
           <p className="font-semibold">101</p>
        </div>
      <div>
         <p className="text-sm text-gray-500">Location</p>
           <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs">
              Available
           </span>
        </div>
     <div>
         <p className="text-sm text-gray-500">Title</p>
          <p className="font-semibold">Clean Code</p>
          </div>
         <div>
           <p className="text-sm text-gray-500">Category</p>
           <p className="font-semibold">Computer Science</p>
       </div>
       <div>
            <p className="text-sm text-gray-500">Author</p>
           <p className="font-semibold">Robert C. Martin</p>
       </div>
      <div>
        <p className="text-sm text-gray-500">Publisher</p>
        <p className="font-semibold">Prentice Hall</p>
       </div>
        <div>
       <p className="text-sm text-gray-500">ISBN</p>
        <p className="font-semibold">978-0-12-235088-4</p>
         </div>
       <div>
        <p className="text-sm text-gray-500">Rack Number</p>
         <p className="font-semibold">03</p>
      </div>
       <div>
         <p className="text-sm text-gray-500">Publish Year</p>
         <p className="font-semibold">2008</p>
         </div>
         <div>
           <p className="text-sm text-gray-500">Date Added</p>
           <p className="font-semibold">Jan 28th, 2026</p>
         </div>
          <div>
          <p className="text-sm text-gray-500">Shelf Number</p>
           <p className="font-semibold">A1</p>
          </div>
          <div>
          <p className="text-sm text-gray-500">Added By</p>
           <p className="font-semibold">STAFF001</p>
         </div>
       </div>

      </div>
     </div>
    );
};

export default BookDetails;
