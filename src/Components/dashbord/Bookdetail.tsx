import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FONT } from "../../constant/Constant";
import type { Book } from "../../store/features/books/booksService";
import { fetchBookCopies } from "../../store/features/books/booksThunks";
import type { AppDispatch, RootState } from "../../store/store";

type Props = {
  onClose: () => void;
  book: Book;
};

const BookDetails: React.FC<Props> = ({ onClose, book }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedBookCopies } = useSelector((state: RootState) => state.books);

  useEffect(() => {
    if (book?._id) {
      dispatch(fetchBookCopies(book._id));
    }
  }, [dispatch, book?._id]);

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
      className="fixed inset-0 bg-black/30 flex justify-center items-center overflow-hidden z-50"
      style={{ fontFamily: FONT.f1 }}
    >
      <div className="bg-white rounded-2xl w-[600px] p-6 max-h-[90vh] flex flex-col shadow-2xl">
        <div className="flex justify-between items-start mb-4 shrink-0">
          <div className="flex gap-3">
            <div className="bg-purple-100 p-2 rounded-xl">
              <img src="src/assets/book/Container (2).png" alt="" className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Book Details</h2>
              <p className="text-sm text-gray-500">
                Complete information about the selected book
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-all"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
          {/* Main Info Grid */}
          <div className="grid grid-cols-2 gap-y-4 gap-x-10 mt-2 p-1">
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Book ID</p>
              <p className="font-semibold text-gray-800">{book.bookId || book._id}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Stock Status</p>
              <span
                className={`px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                  book.status === "available"
                    ? "bg-green-100 text-green-600"
                    : book.status === "issued"
                      ? "bg-red-100 text-red-600"
                      : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {book.status}
              </span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Title</p>
              <p className="font-bold text-indigo-600">{book.title}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Category</p>
              <p className="font-semibold text-gray-800">{book.category}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Author</p>
              <p className="font-semibold text-gray-800">{book.author}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Publisher</p>
              <p className="font-semibold text-gray-800">{book.publisher || "N/A"}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">ISBN</p>
              <p className="font-semibold text-gray-800">{book.isbn || "N/A"}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Location</p>
              <p className="font-semibold text-gray-800">{book.rackNumber} / {book.shelfNumber || "N/A"}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Total Quantity</p>
              <p className="font-bold text-gray-900">{book.quantity || 1}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Condition</p>
              <p className="font-semibold text-gray-800">{book.condition || "Good"}</p>
            </div>
          </div>

          {book.description && (
            <div className="mt-6 bg-gray-50 p-4 rounded-xl">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Description</p>
              <p className="text-sm text-gray-600 leading-relaxed italic">{book.description}</p>
            </div>
          )}

          {/* Individual Copies Section */}
          <div className="mt-8 mb-4">
            <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-1 h-4 bg-indigo-500 rounded-full"></div>
              Individual Book Copies ({selectedBookCopies.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {selectedBookCopies.map((copy: any) => (
                <div 
                  key={copy._id} 
                  className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-white hover:border-indigo-200 transition-all shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      copy.status === 'available' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                    }`}>
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21l-8-18h16l-8 18z" /></svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">{copy.copyNumber}</p>
                      <p className="text-[10px] text-gray-400 font-medium uppercase">
                        Condition: <span className={`font-bold ${
                          copy.condition?.toLowerCase() === 'damaged' ? 'text-orange-600 bg-orange-50 px-1 rounded' : 
                          copy.condition?.toLowerCase() === 'lost' ? 'text-red-600 bg-red-50 px-1 rounded' : 
                          'text-indigo-500'
                        }`}>{copy.condition}</span>
                      </p>
                    </div>
                  </div>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    copy.status === 'available' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                  }`}>
                    {copy.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
