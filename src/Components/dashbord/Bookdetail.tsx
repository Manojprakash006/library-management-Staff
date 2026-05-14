import React from "react";
import { FONT } from "../../constant/Constant";
import type { Book } from "../../store/features/books/booksService";

type Props = {
  onClose: () => void;
  book: Book;
};

const BookDetails: React.FC<Props> = ({ onClose, book }) => {
  if (!book) {
    return null;
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div
      className="fixed inset-0 bg-black/30 flex justify-center items-center  overflow-hidden z-50"
      style={{ fontFamily: FONT.f1 }}
    >
   
      <div className="bg-white rounded-2xl w-150 p-6 max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-3">
            <div className="text-white p-2 rounded-xl">
              <img src="src/assets/book/Container (2).png" alt="" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Book Details</h2>
              <p className="text-sm text-gray-500">
                Complete information about the selected book
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 gap-y-4 gap-x-10 mt-6 flex-1 overflow-auto custom-scrollbar min-h-0">
          <div>
            <p className="text-sm text-gray-500">Book ID</p>
            <p className="font-semibold">{book.bookId || book._id}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Status</p>
            <span
              className={`px-3 py-1 rounded-full text-xs ${
                book.status === "available"
                  ? "bg-green-500 text-white"
                  : book.status === "issued"
                    ? "bg-red-500 text-white"
                    : "bg-yellow-500 text-white"
              }`}
            >
              {book.status === "available"
                ? "Available"
                : book.status === "issued"
                  ? "Issued"
                  : book.status}
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-500">Title</p>
            <p className="font-semibold">{book.title}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Category</p>
            <p className="font-semibold">{book.category}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Author</p>
            <p className="font-semibold">{book.author}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Publisher</p>
            <p className="font-semibold">{book.publisher || "N/A"}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">ISBN</p>
            <p className="font-semibold">{book.isbn || "N/A"}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Rack Number</p>
            <p className="font-semibold">{book.rackNumber}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Publish Year</p>
            <p className="font-semibold">{book.publishYear || "N/A"}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Date Added</p>
            <p className="font-semibold">{formatDate(book.createdAt)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Shelf Number</p> 
            <p className="font-semibold">{book.shelfNumber || "N/A"}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Quantity</p>
            <p className="font-semibold">{book.quantity || 1}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Damaged Copies</p>
            <p className="font-semibold text-orange-600">{book.damagedQuantity || 0}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Lost Copies</p>
            <p className="font-semibold text-red-600">{book.lostQuantity || 0}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Edition</p>
            <p className="font-semibold">{book.edition || "N/A"}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Language</p>
            <p className="font-semibold">{book.language || "English"}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Pages</p>
            <p className="font-semibold">{book.pages || "N/A"}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Price (₹)</p>
            <p className="font-semibold">{book.price || "N/A"}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Book Type</p>
            <p className="font-semibold">{book.bookType || "Issue Book"}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Condition</p>
            <p className="font-semibold">{book.condition || "Good"}</p>
          </div>
        </div>

        {book.description && (
          <div className="mt-6">
            <p className="text-sm text-gray-500">Description</p>
            <p className="font-semibold mt-1">{book.description}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookDetails;
