import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import BookDetails from "./Bookdetail";
import type { RootState } from "../../store/store";
import type { Book } from "../../store/features/books/booksService";

type Props = {
  onClose: () => void;
  rackNumber: string;
};

function Rackbook({ onClose, rackNumber }: Props) {
  const { selectedRack, isLoading } = useSelector(
    (state: RootState) => state.racks,
  );

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  
  const [searchBook, setSearchBook] = useState("");

  const books = selectedRack?.books || [];

 
  const filteredBooks = useMemo(() => {
    return books.filter(
      (book: any) =>
        (book.title || "").toLowerCase().includes(searchBook.toLowerCase()) ||
        (book.author || "").toLowerCase().includes(searchBook.toLowerCase()),
    );
  }, [books, searchBook]);

  return (
    <div className="fixed inset-0 flex justify-center items-center px-2 sm:px-4 bg-black/30 overflow-hidden z-50">

      <div className="bg-white rounded-2xl w-full sm:w-[90%] md:w-175 p-4 sm:p-6 border border-gray-100 max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold">
              Books in Rack {rackNumber} - {selectedRack?.location || "Unknown"}
            </h2>

            {isLoading ? (
              <p className="text-xs sm:text-sm text-gray-500">
                Loading books...
              </p>
            ) : (
              <p className="text-xs sm:text-sm text-gray-500">
                {filteredBooks.length} book(s)
              </p>
            )}
          </div>

          <button className="text-xl text-gray-500" onClick={onClose}>
            ✕
          </button>
        </div>

        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchBook}
          onChange={(e) => setSearchBook(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-blue-400"
        />
        <div className="flex-1 overflow-auto custom-scrollbar pr-2 min-h-0">
          {isLoading && <p className="text-center py-4">Loading...</p>}

          {!isLoading && filteredBooks.length === 0 && (
            <p className="text-center py-4 text-gray-500">No books found</p>
          )}

          {!isLoading &&
            filteredBooks.map((book: any) => (
              <div
                key={book._id || book.bookId}
                className="border border-gray-200 rounded-xl p-3 sm:p-4 mb-4 flex justify-between items-center gap-2"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-sm sm:text-base">
                    {book.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-500">
                    by {book.author}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="border border-gray-300 px-3 py-1 rounded-full text-xs">
                      {book.category}
                    </span>

                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        book.status === "available"
                          ? "bg-green-500 text-white"
                          : book.status === "issued"
                            ? "bg-orange-500 text-white"
                            : "bg-gray-500 text-white"
                      }`}
                    >
                      {book.status}
                    </span>
                  </div>
                </div>

                <button
                  className="border border-gray-300 p-2 rounded-lg"
                  onClick={() => setSelectedBook(book as Book)}
                >
                  <img
                    src="src/assets/book/Icon (1).png"
                    alt=""
                    className="w-5 h-5 sm:w-6 sm:h-6"
                  />
                </button>
              </div>
            ))}
        </div>

        {selectedBook && (
          <BookDetails
            book={selectedBook}
            onClose={() => setSelectedBook(null)}
          />
        )}
      </div>
    </div>
  );
}

export default Rackbook;
