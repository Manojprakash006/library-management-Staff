import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { COLORS ,FONT } from '../../constant/Constant'
import BookDetails from '../../Components/dashbord/Bookdetail';
// import BookAvailableDetails from '../../Components/dashbord/Bookavailable';
import Issueddetail from '../../Components/book/Issueddetail';
import httpClient from '../../api/httpClient';
import { API_END_POINTS } from '../../api/httpEndpoints';
import { fetchBooks, fetchBooksAddedToday } from '../../store/features/books/booksThunks'
import { setPagination } from '../../store/slices/booksSlice'
import type { RootState, AppDispatch } from '../../store/store'
import type { Book } from '../../store/features/books/booksService'
import Pagination from '../../Components/shared/Pagination';

const Books = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { books, isLoading, page, limit, total, totalPages } = useSelector((state: RootState) => state.books)

  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null)
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<'all' | 'newArrivals'>('newArrivals');
  const lastFetchRef = useRef<{page:number, limit:number, mode: 'all' | 'newArrivals'}>({page: 0, limit: 0, mode: 'all'});

  const [errors, setErrors] = useState({
    bookId: "",
    title: "",
    author: "",
    category: "",
    rackNumber: "",
  });

  useEffect(() => {
    const lastFetch = lastFetchRef.current;
    if (viewMode === 'all') {
      if (lastFetch.page !== page || lastFetch.limit !== limit || lastFetch.mode !== 'all') {
        dispatch(fetchBooks({ page, limit }));
        lastFetchRef.current = { page, limit, mode: 'all' };
      }
    } else if (lastFetch.mode !== 'newArrivals') {
      dispatch(fetchBooksAddedToday());
      lastFetchRef.current = { ...lastFetch, mode: 'newArrivals' };
    }
  }, [dispatch, page, limit, viewMode])

  const filteredBooks = useMemo(() => {
    if (!search) return books;
    const lowerSearch = search.toLowerCase();
    return books.filter(book => 
      book.title.toLowerCase().includes(lowerSearch) || 
      book.author.toLowerCase().includes(lowerSearch) ||
      (book.bookId && book.bookId.toLowerCase().includes(lowerSearch)) ||
      book.category.toLowerCase().includes(lowerSearch)
    );
  }, [books, search]);

  const [Bookavailabledetail,setBookavailabledetail]=useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [issueddetailOpen,setIssueddetailOpen]=useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    bookId: "",
    isbn: "",
    title: "",
    author: "",
    category: "",
    rackNumber: "",
    shelfNumber: "",
    publisher: "",
    publishYear: "",
    edition: "",
    language: "English",
    pages: "",
    price: "",
    bookType: "Issue Book",
    condition: "Good",
    status: "available",
    description: "",
    quantity: "1",
    rating: "0",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" })); 
  };




  const validate = () => {
    let newErrors = {
      bookId: "",
      title: "",
      author: "",
      category: "",
      rackNumber: "",
    }
if (!formData.bookId.trim()) {
  newErrors.bookId = "Book ID is required";
}
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.author.trim()) newErrors.author = "Author is required";
    if (!formData.category.trim()) newErrors.category = "Category is required";
    if (!formData.rackNumber.trim())
      newErrors.rackNumber = "Rack number is required";

    setErrors(newErrors);

    return Object.values(newErrors).every((err) => err === "");
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const bookData = {
        ...formData,
        publishYear: formData.publishYear
          ? parseInt(formData.publishYear)
          : undefined,
        pages: formData.pages ? parseInt(formData.pages) : undefined,
        price: formData.price ? parseFloat(formData.price) : undefined,
        quantity: formData.quantity ? parseInt(formData.quantity) : 1,
        rating: formData.rating !== "" ? Number(formData.rating) : undefined,
      };

      await httpClient.post(API_END_POINTS.books.create, bookData);

      if (viewMode === "all") {
        dispatch(fetchBooks({ page, limit }));
      } else {
        dispatch(fetchBooksAddedToday());
      }
       setNotification({
         type: "success",
         message: "Book added successfully!",
       });
       setTimeout(() => setNotification(null), 3000);

      setFormData({
        bookId: "",
        isbn: "",
        title: "",
        author: "",
        category: "",
        rackNumber: "",
        shelfNumber: "",
        publisher: "",
        publishYear: "",
        edition: "",
        language: "English",
        pages: "",
        price: "",
        bookType: "Issue Book",
        condition: "Good",
        status: "available",
        description: "",
        quantity: "1",
        rating: "0",
      });
    } catch (error: any) {
      console.error("Failed to add book:", error);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="p-6  min-h-screen" style={{ fontFamily: FONT.f1 }}>
      {notification && (
        <div
          className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg ${
            notification.type === "success" ? "bg-green-500" : "bg-red-500"
          } text-white`}
        >
          {notification.message}
        </div>
      )}
      <div
        className="p-4 rounded-xl mb-4 flex justify-between items-center"
        style={{
          background: `linear-gradient(90deg, ${COLORS.books.b1} 90%, ${COLORS.books.b2} 10%)`,
        }}
      >
        <div>
          <h2 className="font-bold text-lg">
            {viewMode === "all" ? "Book Management" : "New Arrivals"}
          </h2>
          <p className="text-sm text-gray-500">
            {viewMode === "all"
              ? `${total} book(s) in library`
              : `${total} book(s) added today`}
          </p>
        </div>
        <button
          className={`${viewMode === "newArrivals" ? "bg-orange-500" : "bg-purple-600"} text-white px-3 py-1 rounded text-sm hover:opacity-90 transition-all shadow-sm font-medium`}
          onClick={() =>
            setViewMode(viewMode === "all" ? "newArrivals" : "all")
          }
        >
          {viewMode === "all" ? "New Arrivals" : "View All Books"}
        </button>
      </div>
      <div className="bg-white p-6 rounded-xl shadow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold">
              Book ID <span className="text-red-500">*</span>
            </label>
            <input
              value={formData.bookId}
              onChange={(e) => handleChange("bookId", e.target.value)}
              className="w-full border border-gray-100 p-2 rounded"
              style={{ background: COLORS.books.b4 }}
              placeholder="e.g., B001"
            />
            {errors.bookId && (
              <p className="text-red-500 text-xs mt-1">{errors.bookId}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-semibold">
              Book Title <span className="text-red-500">*</span>
            </label>
            <input
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              className="w-full rounded p-2 border border-gray-100"
              style={{ background: COLORS.books.b4 }}
              placeholder="Enter book title"
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">{errors.title}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-semibold">
              Author <span className="text-red-500">*</span>
            </label>
            <input
              value={formData.author}
              onChange={(e) => handleChange("author", e.target.value)}
              className="w-full border p-2 border border-gray-100 "
              style={{ background: COLORS.books.b4 }}
              placeholder="Enter author name"
            />
            {errors.author && (
              <p className="text-red-500 text-xs mt-1">{errors.author}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-semibold">ISBN</label>
            <input
              value={formData.isbn}
              onChange={(e) => handleChange("isbn", e.target.value)}
              className="border w-full p-2 border-gray-100 rounded"
              style={{ background: COLORS.books.b4 }}
              placeholder="e.g., 978-3-16-148410-0"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Publisher</label>
            <input
              value={formData.publisher}
              onChange={(e) => handleChange("publisher", e.target.value)}
              className="w-full rounded p-2 border border-gray-100"
              style={{ background: COLORS.books.b4 }}
              placeholder="Enter publisher"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Publish Year</label>
            <input
              value={formData.publishYear}
              onChange={(e) => handleChange("publishYear", e.target.value)}
              className="w-full p-2  border border-gray-100 p-2 rounded"
              style={{ background: COLORS.books.b4 }}
              placeholder="e.g., 2024"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Edition</label>
            <input
              value={formData.edition}
              onChange={(e) => handleChange("edition", e.target.value)}
              className="w-full border border-gray-100 p-2 rounded"
              style={{ background: COLORS.books.b4 }}
              placeholder="e.g., 2nd"
            />
          </div>

          <div>
            <label className="text-sm font-semibold ">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleChange("category", e.target.value)}
              className="w-full border border-gray-100 p-2 rounded"
            >
              <option value="">Select category</option>
              <option value="Programming">Programming</option>
              <option value="Fiction">Fiction</option>
              <option value="Non Fiction">Non Fiction</option>
              <option value="Science">Science</option>
              <option value="Technology">Technology</option>
              <option value="Computer Science">Computer Science</option>
            </select>
            {errors.category && (
              <p className="text-red-500 text-xs mt-1">{errors.category}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-semibold">Language</label>
            <input
              value={formData.language}
              onChange={(e) => handleChange("language", e.target.value)}
              className="w-full border border-gray-100 p-2 rounded"
              style={{ background: COLORS.books.b4 }}
              placeholder="English"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Pages</label>
            <input
              value={formData.pages}
              onChange={(e) => handleChange("pages", e.target.value)}
              className="w-full border border-gray-100 p-2 rounded"
              style={{ background: COLORS.books.b4 }}
              placeholder="e.g., 350"
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Price (₹)</label>
            <input
              value={formData.price}
              onChange={(e) => handleChange("price", e.target.value)}
              className="w-full border border-gray-100 p-2 rounded"
              style={{ background: COLORS.books.b4 }}
              placeholder="e.g., 499.00"
            />
          </div>

          <div>
            <label className="text-sm font-bold">
              Rack Number <span className="text-red-500">*</span>
            </label>
            <input
              value={formData.rackNumber}
              onChange={(e) => handleChange("rackNumber", e.target.value)}
              placeholder="e.g., R1, Rack A"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
            {errors.rackNumber && (
              <p className="text-red-500 text-xs mt-1">{errors.rackNumber}</p>
            )}
          </div>

          <div>
            <label
              className="text-sm font-semibold"
              style={{ background: COLORS.books.b4 }}
            >
              Shelf Number
            </label>
            <input
              value={formData.shelfNumber}
              onChange={(e) => handleChange("shelfNumber", e.target.value)}
              className="w-full border border-gray-100 p-2 rounded"
              placeholder="e.g., A1"
            />
          </div>

          <div>
            <label className="text-sm font-bold">Book Type</label>
            <select
              value={formData.bookType}
              onChange={(e) => handleChange("bookType", e.target.value)}
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            >
              <option value="Issue Book">Issue Book</option>
              <option value="Reference Book">Reference Book</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-bold">Quantity</label>
            <input
              value={formData.quantity}
              onChange={(e) => handleChange("quantity", e.target.value)}
              placeholder="e.g., 5"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-bold">Rating</label>
            <input
              type="number"
              min="0"
              max="5"
              value={formData.rating}
              onChange={(e) => handleChange("rating", e.target.value)}
              placeholder="0-5"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="text-sm font-bold">Condition</label>
          <select
            value={formData.condition}
            onChange={(e) => handleChange("condition", e.target.value)}
            className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
          >
            <option value="New">New</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
            <option value="Poor">Poor</option>
          </select>
        </div>
        <div className="mt-4">
          <label className="text-sm font-semibold">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            className="w-full border border-gray-100 p-2 rounded"
            placeholder="Enter book description (optional)"
            style={{ background: COLORS.books.b4 }}
          />
        </div>
        <div className="mt-4 flex gap-3">
          <button
            onClick={() => handleSubmit()}
            disabled={isSubmitting}
            className="flex-1 text-white py-2 rounded disabled:opacity-50"
            style={{ background: COLORS.books.b5 }}
          >
            {isSubmitting ? "Saving..." : "Add Book to Library"}
          </button>
        </div>
      </div>
      <div className="m-3">
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search books by title, author, or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            style={{ background: COLORS.books.b4 }}
          />
        </div>
        <div>
          <div
            className="flex border border-gray-200 rounded-xl items-start sm:items-center gap-3 mb-6"
            style={{ background: COLORS.books.b1 }}
          >
            <div className="text-white p-3 rounded-xl">
              <img
                src="src/assets/book/bookreed.png"
                alt=""
                className="w-15 h-15 "
              />
            </div>
            <div>
              <h1 className="text-xl font-bold">
                {viewMode === "all" ? "Book List" : "Today's New Arrivals"}
              </h1>
              <p className="text-sm text-gray-500">
                {isLoading
                  ? "Loading..."
                  : `${filteredBooks.length} book(s) ${viewMode === "all" ? "found" : "added today"}`}
              </p>
            </div>
          </div>

          {isLoading && <p className="text-center py-4">Loading books...</p>}

          {!isLoading && filteredBooks.length === 0 && (
            <p className="text-center py-4 text-gray-500">No books found.</p>
          )}

          {!isLoading &&
            filteredBooks.map((book: Book) => (
              <div
                key={book._id}
                className="border border-blue-100 rounded-xl p-4 mb-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                style={{ background: COLORS.books.b4 }}
              >
                <div className="flex gap-4 w-full">
                  <div className="p-3 rounded-xl">
                    <img
                      src={book.coverUrl || "src/assets/book/bookicon.png"}
                      alt=""
                      className="w-10 h-10 sm:w-10 sm:h-10"
                    />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-bold">{book.title}</h2>
                    <p className="text-sm text-gray-500">by {book.author}</p>
                    <div className="flex flex-wrap gap-2 mt-2 text-xs">
                      <span className="border border-blue-200 px-2 py-1 rounded-full">
                        ID: {book.bookId || book._id}
                      </span>
                      <span className="border border-blue-200 px-2 py-1 rounded-full">
                        {book.rackNumber}
                      </span>
                      <span className="border border-blue-200 px-2 py-1 rounded-full">
                        {book.category}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <button
                    className={`${book.status === "available" ? "bg-green-500" : book.status === "issued" ? "bg-red-500" : "bg-yellow-500"} text-white px-2 py-1 rounded text-sm`}
                  >
                    {book.status === "available"
                      ? "Available"
                      : book.status === "issued"
                        ? "Issued"
                        : book.status}
                  </button>
                  <div
                    className="border border-gray-300 p-1 rounded-lg"
                    onClick={() => {
                      setSelectedBook(book);
                      book.status === "issued"
                        ? setIssueddetailOpen(true)
                        : setBookavailabledetail(true);
                    }}
                  >
                    <img
                      src="src/assets/book/Icon (1).png"
                      alt=""
                      className="w-5 h-5 sm:w-6 sm:h-6"
                    />
                  </div>
                </div>
              </div>
            ))}

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={(newPage) =>
              dispatch(setPagination({ page: newPage, limit }))
            }
            totalEntries={total}
            limit={limit}
          />
        </div>
      </div>
      {issueddetailOpen && selectedBook && (
        <Issueddetail
          onClose={() => setIssueddetailOpen(false)}
          book={selectedBook}
        />
      )}
      {Bookavailabledetail && selectedBook && (
        <BookDetails
          onClose={() => setBookavailabledetail(false)}
          book={selectedBook}
        />
      )}
    </div>
  );
}

export default Books