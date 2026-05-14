import { useState, useEffect, useRef, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { COLORS ,FONT } from '../../constant/Constant'
import BookDetails from '../../Components/dashbord/Bookdetail';
// import BookAvailableDetails from '../../Components/dashbord/Bookavailable';
import Issueddetail from '../../Components/book/Issueddetail';
import httpClient from '../../api/httpClient';
import { API_END_POINTS } from '../../api/httpEndpoints';
import { fetchBooks, fetchBooksAddedToday, fetchCategories } from '../../store/features/books/booksThunks'
import { setPagination } from '../../store/slices/booksSlice'
import type { RootState, AppDispatch } from '../../store/store'
import type { Book } from '../../store/features/books/booksService'
import { fetchRacks } from '../../store/features/racks/racksThunks';
import { X, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';
import Pagination from '../../Components/shared/Pagination';
import ReturnBookModal from '../../Components/book/ReturnBookModal';
import IssueBook from '../../Components/IssueBook/IssueBook';
import { usePermissions } from '../../hooks/usePermissions';

const Books = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { checkPermission } = usePermissions();
  const { books, isLoading, page, limit, total, totalPages, categories } = useSelector((state: RootState) => state.books)
  const { racks } = useSelector((state: RootState) => state.racks);

  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<'all' | 'newArrivals'>('newArrivals');
  const lastFetchRef = useRef<{page:number, limit:number, mode: 'all' | 'newArrivals'}>({page: 0, limit: 0, mode: 'all'});

  const [errors, setErrors] = useState({
    bookId: "",
    title: "",
    author: "",
    category: "",
    rackNumber: "",
    shelfNumber: "",
  });

  useEffect(() => {
    dispatch(fetchRacks());
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const lastFetch = lastFetchRef.current;
    const fetchData = async () => {
      if (viewMode === 'all') {
        if (lastFetch.page !== page || lastFetch.limit !== limit || lastFetch.mode !== 'all') {
          await dispatch(fetchBooks({ page, limit }));
          lastFetchRef.current = { page, limit, mode: 'all' };
        }
      } else if (lastFetch.mode !== 'newArrivals') {
        await dispatch(fetchBooksAddedToday());
        lastFetchRef.current = { ...lastFetch, mode: 'newArrivals' };
      }
      setHasFetched(true);
    };
    fetchData();
  }, [dispatch, page, limit, viewMode]);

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
  const [returnModalOpen, setReturnModalOpen] = useState(false);
  const [showIssueBook, setShowIssueBook] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);

  // Search terms and dropdown states
  const [catSearch, setCatSearch] = useState("");
  const [rackSearch, setRackSearch] = useState("");
  const [shelfSearch, setShelfSearch] = useState("");
  const [showCatList, setShowCatList] = useState(false);
  const [showRackList, setShowRackList] = useState(false);
  const [showShelfList, setShowShelfList] = useState(false);
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);
  const [isCreatingRack, setIsCreatingRack] = useState(false);
  const [isCreatingShelf, setIsCreatingShelf] = useState(false);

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
    damagedQuantity: "0",
    lostQuantity: "0",
  });

  const handleChange = (field: string, value: string) => {
    if (field === "rackNumber") {
      setFormData((prev) => ({ ...prev, rackNumber: value, shelfNumber: "" }));
    } else {
      setFormData((prev) => ({ ...prev, [field]: value }));
    }
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };




  const validate = () => {
    let newErrors = {
      bookId: "",
      title: "",
      author: "",
      category: "",
      rackNumber: "",
      shelfNumber: "",
    }
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.author.trim()) newErrors.author = "Author is required";
    if (!formData.category.trim()) newErrors.category = "Category is required";
    
    if (!formData.rackNumber.trim() || formData.rackNumber === "NEW_RACK_MODE")
      newErrors.rackNumber = "Please select or enter a Rack";
      
    if (!formData.shelfNumber.trim() || formData.shelfNumber === "NEW_SHELF_MODE")
      newErrors.shelfNumber = "Please select or enter a Shelf";

    setErrors(newErrors);

    return Object.values(newErrors).every((err) => err === "");
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const pagesCount = formData.pages ? parseInt(formData.pages) : 1;
      if (pagesCount < 1) {
        toast.error("Pages must be at least 1");
        return;
      }

      const bookData = {
        ...formData,
        publishYear: formData.publishYear
          ? parseInt(formData.publishYear)
          : undefined,
        pages: pagesCount,
        price: formData.price ? parseFloat(formData.price) : undefined,
        quantity: formData.quantity ? parseInt(formData.quantity) : 1,
        rating: formData.rating !== "" ? Number(formData.rating) : undefined,
        damagedQuantity: formData.damagedQuantity ? parseInt(formData.damagedQuantity) : 0,
        lostQuantity: formData.lostQuantity ? parseInt(formData.lostQuantity) : 0,
      };

      await httpClient.post(API_END_POINTS.books.create, bookData);

      if (viewMode === "all") {
        dispatch(fetchBooks({ page, limit }));
      } else {
        dispatch(fetchBooksAddedToday());
      }
      toast.success("Book added successfully!");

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
        damagedQuantity: "0",
        lostQuantity: "0",
      });
      setCatSearch("");
      setRackSearch("");
      setShelfSearch("");
    } catch (error: any) {
      console.error("Failed to add book:", error);
      toast.error(error.response?.data?.message || "Failed to add book");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReturnSuccess = () => {
    if (viewMode === "all") {
      dispatch(fetchBooks({ page, limit }));
    } else {
      dispatch(fetchBooksAddedToday());
    }
    dispatch(fetchStatCards());
  };
  return (
    <div className="p-6  min-h-screen" style={{ fontFamily: FONT.f1 }}>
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
            <div className="relative">
              {isCreatingCategory ? (
                <div className="flex gap-2 animate-in slide-in-from-left-2 duration-300">
                  <input
                    autoFocus
                    value={formData.category}
                    onChange={(e) => handleChange("category", e.target.value)}
                    placeholder="Enter new category..."
                    className="w-full border border-[#4F39F6] p-2 rounded bg-white shadow-sm outline-none"
                    onKeyDown={(e) => {
                      if (e.key === "Escape" || e.key === "Enter") {
                        setIsCreatingCategory(false);
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      setIsCreatingCategory(false);
                      handleChange("category", "");
                    }}
                    className="px-3 bg-gray-100 text-gray-500 rounded hover:bg-gray-200 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <div 
                    className="w-full border border-gray-100 p-2 rounded flex items-center justify-between cursor-pointer focus-within:border-[#4F39F6] transition-all"
                    onClick={() => setShowCatList(!showCatList)}
                  >
                    <input
                      type="text"
                      className="bg-transparent outline-none w-full cursor-pointer"
                      placeholder={formData.category || "Select or Search category"}
                      value={catSearch}
                      onChange={(e) => {
                        setCatSearch(e.target.value);
                        setShowCatList(true);
                      }}
                    />
                    <ChevronDown size={16} className={`text-gray-400 transition-transform ${showCatList ? 'rotate-180' : ''}`} />
                  </div>

                  {showCatList && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded shadow-xl max-h-60 overflow-y-auto">
                      <div 
                        className="px-4 py-2 text-sm text-[#4F39F6] font-bold hover:bg-gray-50 cursor-pointer border-b border-gray-100"
                        onClick={() => {
                          setIsCreatingCategory(true);
                          if (catSearch) handleChange("category", catSearch);
                          setShowCatList(false);
                        }}
                      >
                        + Create New Category {catSearch ? `"${catSearch}"` : ""}
                      </div>
                      {categories
                        .filter(cat => cat.toLowerCase().includes(catSearch.toLowerCase()))
                        .map((cat) => (
                          <div 
                            key={cat} 
                            className={`px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer ${formData.category === cat ? 'bg-blue-50 text-[#4F39F6]' : ''}`}
                            onClick={() => {
                              handleChange("category", cat);
                              setCatSearch("");
                              setShowCatList(false);
                            }}
                          >
                            {cat}
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              )}
            </div>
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
            <div className="relative">
              {isCreatingRack ? (
                <div className="flex gap-2 animate-in slide-in-from-left-2 duration-300">
                  <input
                    autoFocus
                    value={formData.rackNumber}
                    onChange={(e) => handleChange("rackNumber", e.target.value)}
                    placeholder="Enter new rack name..."
                    className="w-full border border-[#4F39F6] p-2 rounded bg-white shadow-sm outline-none"
                    onKeyDown={(e) => {
                      if (e.key === "Escape" || e.key === "Enter") {
                        setIsCreatingRack(false);
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      setIsCreatingRack(false);
                      handleChange("rackNumber", "");
                    }}
                    className="px-3 bg-gray-100 text-gray-500 rounded hover:bg-gray-200 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <div 
                    className="w-full border border-gray-100 p-2 rounded flex items-center justify-between cursor-pointer focus-within:border-[#4F39F6] transition-all"
                    onClick={() => setShowRackList(!showRackList)}
                  >
                    <input
                      type="text"
                      className="bg-transparent outline-none w-full cursor-pointer"
                      placeholder={formData.rackNumber || "Select or Search Rack"}
                      value={rackSearch}
                      onChange={(e) => {
                        setRackSearch(e.target.value);
                        setShowRackList(true);
                      }}
                    />
                    <ChevronDown size={16} className={`text-gray-400 transition-transform ${showRackList ? 'rotate-180' : ''}`} />
                  </div>

                  {showRackList && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded shadow-xl max-h-60 overflow-y-auto">
                      <div 
                        className="px-4 py-2 text-sm text-[#4F39F6] font-bold hover:bg-gray-50 cursor-pointer border-b border-gray-100"
                        onClick={() => {
                          setIsCreatingRack(true);
                          if (rackSearch) handleChange("rackNumber", rackSearch);
                          setShowRackList(false);
                        }}
                      >
                        + Create New Rack {rackSearch ? `"${rackSearch}"` : ""}
                      </div>
                      {racks
                        .filter(rack => rack.rackNumber.toLowerCase().includes(rackSearch.toLowerCase()))
                        .map((rack) => {
                          const totalQty = rack.totalQuantity || 0;
                          const capacity = rack.capacity || 50;
                          const isFull = totalQty >= capacity;
                          return (
                            <div 
                              key={rack.rackNumber} 
                              className={`px-4 py-2 text-sm flex justify-between items-center hover:bg-gray-50 cursor-pointer ${formData.rackNumber === rack.rackNumber ? 'bg-blue-50 text-[#4F39F6]' : ''} ${isFull ? 'opacity-50 cursor-not-allowed' : ''}`}
                              onClick={() => {
                                if (!isFull) {
                                  handleChange("rackNumber", rack.rackNumber);
                                  setRackSearch("");
                                  setShowRackList(false);
                                }
                              }}
                            >
                              <span>{rack.rackNumber}</span>
                              <span className={`text-[10px] ${isFull ? 'text-red-500' : 'text-gray-400'}`}>
                                {isFull ? 'FULL' : `${totalQty}/${capacity} Filled`}
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              )}
            </div>
            {errors.rackNumber && (
              <p className="text-red-500 text-xs mt-1">{errors.rackNumber}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-semibold">Shelf Number</label>
            <div className="relative">
              {isCreatingShelf ? (
                <div className="flex gap-2 animate-in slide-in-from-left-2 duration-300">
                  <input
                    autoFocus
                    value={formData.shelfNumber}
                    onChange={(e) => handleChange("shelfNumber", e.target.value)}
                    placeholder="e.g., S1, Shelf A"
                    className="w-full border border-[#4F39F6] p-2 rounded bg-white shadow-sm outline-none"
                    onKeyDown={(e) => {
                      if (e.key === "Escape" || e.key === "Enter") {
                        setIsCreatingShelf(false);
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      setIsCreatingShelf(false);
                      handleChange("shelfNumber", "");
                    }}
                    className="px-3 bg-gray-100 text-gray-500 rounded hover:bg-gray-200 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <div 
                    className={`w-full border border-gray-100 p-2 rounded flex items-center justify-between cursor-pointer focus-within:border-[#4F39F6] transition-all ${!formData.rackNumber ? 'bg-gray-100 cursor-not-allowed opacity-50' : ''}`}
                    onClick={() => formData.rackNumber && setShowShelfList(!showShelfList)}
                  >
                    <input
                      type="text"
                      disabled={!formData.rackNumber}
                      className="bg-transparent outline-none w-full cursor-pointer disabled:cursor-not-allowed"
                      placeholder={formData.shelfNumber || (formData.rackNumber ? "Select or Search Shelf" : "Select Rack first")}
                      value={shelfSearch}
                      onChange={(e) => {
                        setShelfSearch(e.target.value);
                        setShowShelfList(true);
                      }}
                    />
                    <ChevronDown size={16} className={`text-gray-400 transition-transform ${showShelfList ? 'rotate-180' : ''}`} />
                  </div>

                  {showShelfList && formData.rackNumber && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded shadow-xl max-h-60 overflow-y-auto">
                      <div 
                        className="px-4 py-2 text-sm text-[#4F39F6] font-bold hover:bg-gray-50 cursor-pointer border-b border-gray-100"
                        onClick={() => {
                          setIsCreatingShelf(true);
                          if (shelfSearch) handleChange("shelfNumber", shelfSearch);
                          setShowShelfList(false);
                        }}
                      >
                        + Create New Shelf {shelfSearch ? `"${shelfSearch}"` : ""}
                      </div>
                      {(() => {
                        const selectedRack = racks.find((r: any) => r.rackNumber === formData.rackNumber);
                        if (!selectedRack || !selectedRack.shelves) return null;
                        
                        return Object.values(selectedRack.shelves)
                          .filter((shelf: any) => shelf.shelfNumber.toLowerCase().includes(shelfSearch.toLowerCase()))
                          .map((shelf: any) => {
                            const totalQty = shelf.totalQuantity || 0;
                            const capacity = shelf.capacity || 10;
                            const isFull = totalQty >= capacity;
                            return (
                              <div 
                                key={shelf.shelfNumber} 
                                className={`px-4 py-2 text-sm flex justify-between items-center hover:bg-gray-50 cursor-pointer ${formData.shelfNumber === shelf.shelfNumber ? 'bg-blue-50 text-[#4F39F6]' : ''} ${isFull ? 'opacity-50 cursor-not-allowed' : ''}`}
                                onClick={() => {
                                  if (!isFull) {
                                    handleChange("shelfNumber", shelf.shelfNumber);
                                    setShelfSearch("");
                                    setShowShelfList(false);
                                  }
                                }}
                              >
                                <span>{shelf.shelfNumber}</span>
                                <span className={`text-[10px] ${isFull ? 'text-red-500' : 'text-gray-400'}`}>
                                  {isFull ? 'FULL' : `${totalQty}/${capacity} Filled`}
                                </span>
                              </div>
                            );
                          });
                      })()}
                    </div>
                  )}
                </div>
              )}
            </div>
            {errors.shelfNumber && (
              <p className="text-red-500 text-xs mt-1">{errors.shelfNumber}</p>
            )}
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

          <div>
            <label className="text-sm font-bold">Damaged Copies</label>
            <input
              type="number"
              min="0"
              value={formData.damagedQuantity}
              onChange={(e) => handleChange("damagedQuantity", e.target.value)}
              placeholder="0"
              className="mt-1 w-full rounded-lg bg-[#F9FAFB] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="text-sm font-bold">Lost Copies</label>
            <input
              type="number"
              min="0"
              value={formData.lostQuantity}
              onChange={(e) => handleChange("lostQuantity", e.target.value)}
              placeholder="0"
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
          {checkPermission('CAN_MANAGE_BOOKS') ? (
            <button
              onClick={() => handleSubmit()}
              disabled={isSubmitting}
              className="flex-1 text-white py-2 rounded disabled:opacity-50 font-semibold"
              style={{ background: COLORS.books.b5 }}
            >
              {isSubmitting ? "Saving..." : "+ Add Book to Library"}
            </button>
          ) : (
            <div className="flex-1 bg-gray-100 text-gray-400 py-2 rounded font-semibold text-center cursor-not-allowed">
              Add Book (Cataloguer Only)
            </div>
          )}

          {checkPermission('CAN_MANAGE_ISSUES') ? (
            <button
              onClick={() => setShowIssueBook(true)}
              className="flex-1 bg-black text-white py-2 rounded hover:bg-gray-800 transition-all font-semibold"
            >
              + Issue Book
            </button>
          ) : (
            <div className="flex-1 bg-gray-100 text-gray-400 py-2 rounded font-semibold text-center cursor-not-allowed">
              Issue Book (Circulation Only)
            </div>
          )}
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
                {isLoading && filteredBooks.length === 0
                  ? "Loading..."
                  : hasFetched && filteredBooks.length === 0
                    ? "No books found"
                    : `${filteredBooks.length} book(s) ${viewMode === "all" ? "found" : "added today"}`}
              </p>
            </div>
          </div>

          {isLoading && filteredBooks.length === 0 && (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="border border-gray-100 rounded-xl p-4 animate-pulse bg-gray-50">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-gray-200 rounded-xl"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                      <div className="flex gap-2 mt-2">
                        <div className="h-4 w-16 bg-gray-100 rounded-full"></div>
                        <div className="h-4 w-16 bg-gray-100 rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-7 w-16 bg-gray-200 rounded"></div>
                      <div className="h-8 w-8 bg-gray-100 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isLoading && hasFetched && filteredBooks.length === 0 && (
            <p className="text-center py-4 text-gray-500">No books found.</p>
          )}

          {filteredBooks.map((book: Book) => (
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
                      {book.damagedQuantity > 0 && (
                        <span className="border border-orange-200 bg-orange-50 text-orange-600 px-2 py-1 rounded-full font-medium">
                          {book.damagedQuantity} Damaged
                        </span>
                      )}
                      {book.lostQuantity > 0 && (
                        <span className="border border-red-200 bg-red-50 text-red-600 px-2 py-1 rounded-full font-medium">
                          {book.lostQuantity} Lost
                        </span>
                      )}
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
                  {book.status === "issued" && (
                    <button
                      title="Return Book"
                      onClick={() => {
                        setSelectedBook(book);
                        setReturnModalOpen(true);
                      }}
                      className="bg-purple-100 hover:bg-purple-200 p-1.5 rounded-lg transition-colors border border-purple-200"
                    >
                      <img 
                        src="src/assets/book/return.png" 
                        alt="Return" 
                        className="w-5 h-5"
                        onError={(e) => {
                          // Fallback if image doesn't exist
                          (e.target as HTMLImageElement).src = "src/assets/book/Icon (1).png";
                        }}
                      />
                    </button>
                  )}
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
      {returnModalOpen && selectedBook && (
        <ReturnBookModal
          onClose={() => setReturnModalOpen(false)}
          book={selectedBook}
          onSuccess={handleReturnSuccess}
        />
      )}
      {showIssueBook && (
        <IssueBook onClose={() => setShowIssueBook(false)} />
      )}
    </div>
  );
}

export default Books