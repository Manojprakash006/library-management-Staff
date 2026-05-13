import React from "react";
import { FONT } from "../../constant/Constant";
import type { Book } from "../../store/features/books/booksService";

type Props = {
  onClose: () => void;
  book: Book;
};

const Issueddetail: React.FC<Props> = ({ onClose, book }) => {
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

        {/* Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-10 mt-6">
          <div>
            <p className="text-xs sm:text-sm text-gray-500">Book ID</p>
            <p className="font-semibold text-sm sm:text-base">{book.bookId || book._id}</p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Location</p>
            <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-[10px] sm:text-xs">
              {book.status}
            </span>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Title</p>
            <p className="font-semibold text-sm sm:text-base">
              {book.title}
            </p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Category</p>
            <p className="font-semibold text-sm sm:text-base">
              {book.category}
            </p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Author</p>
            <p className="font-semibold text-sm sm:text-base">
              {book.author}
            </p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Publisher</p>
            <p className="font-semibold text-sm sm:text-base">{book.publisher || "N/A"}</p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">ISBN</p>
            <p className="font-semibold text-sm sm:text-base">
              {book.isbn || "N/A"}
            </p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Rack Number</p>
            <p className="font-semibold text-sm sm:text-base">{book.rackNumber}</p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Publish Year</p>
            <p className="font-semibold text-sm sm:text-base">{book.publishYear || "N/A"}</p>
          </div>

          <div>
            <p className="text-xs sm:text-sm text-gray-500">Date Added</p>
            <p className="font-semibold text-sm sm:text-base">
              {book.createdAt ? new Date(book.createdAt).toLocaleDateString() : "N/A"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Issueddetail;