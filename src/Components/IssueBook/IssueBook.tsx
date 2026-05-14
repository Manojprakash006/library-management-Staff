import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FONT } from "../../constant/Constant";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchStatCards, issueBook } from "../../store/features/dashboard/dashboardThunks";
import { fetchMembers } from "../../store/features/members/membersThunks";
import { fetchBooks, fetchBookCopies } from "../../store/features/books/booksThunks";
import { fetchAllIssues } from "../../store/features/issueBooks/issueBooksThunks";
import toast from "react-hot-toast";

type IssueCardProps = {
  onClose: () => void;
};

const IssueBook: React.FC<IssueCardProps> = ({ onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { books } = useSelector((state: RootState) => state.books);
  const { members } = useSelector((state: RootState) => state.members);
  const { isLoading } = useSelector((state: RootState) => state.dashboard);
  const { issues } = useSelector((state: RootState) => state.issueBooks);

  const [selectedBooks, setSelectedBooks] = useState<any[]>([]);
  const [selectedMemberId, setSelectedMemberId] = useState<string>("");
  const [issueType, setIssueType] = useState<"inside" | "home">("home");
  const [days, setDays] = useState<number>(7);
  const [memberSearch, setMemberSearch] = useState("");
  const [bookSearch, setBookSearch] = useState("");
  const [searchBook, setSearchBook] = useState<string>("");
  const [errors, setErrors] = useState<{
    member?: string;
    books?: string;
  }>({});

  const booksList = React.useMemo(() => {
    return (books || []).filter((b: any) =>
      b.title?.toLowerCase().includes(bookSearch.toLowerCase()) ||
      b.bookId?.toLowerCase().includes(bookSearch.toLowerCase()) ||
      b.author?.toLowerCase().includes(bookSearch.toLowerCase())
    );
  }, [books, bookSearch]);

  const membersList = React.useMemo(() => {
    return (members || []).filter((m: any) =>
      m.name?.toLowerCase().includes(memberSearch.toLowerCase()) ||
      m.memberId?.toLowerCase().includes(memberSearch.toLowerCase())
    );
  }, [members, memberSearch]);

  useEffect(() => {
    dispatch(fetchBooks({ limit: 1000 }));
    dispatch(fetchMembers({ limit: 1000 }));
    dispatch(fetchAllIssues({ limit: 1000, status: 'Active' }));
  }, [dispatch]);

  const homeBooksHeld = React.useMemo(() => {
    if (!selectedMemberId || !issues) return 0;
    return issues.filter((issue: any) =>
      (issue.memberId === selectedMemberId || (typeof issue.memberId === 'object' && issue.memberId?._id === selectedMemberId)) &&
      !issue.returnDate &&
      issue.issueType === "Taking Home"
    ).length;
  }, [issues, selectedMemberId]);

  const maxAllowed = 5;
  const remainingSlots = issueType === "home" ? (maxAllowed - homeBooksHeld) : 999;

  const handleAddBook = (bookId: string) => {
    if (!bookId) return;

    if (issueType === "home" && (selectedBooks.length + homeBooksHeld) >= maxAllowed) {
      toast.error(`Member already has ${homeBooksHeld} books at home. Max limit is ${maxAllowed}.`);
      return;
    }

    if (selectedBooks.find(b => b._id === bookId)) {
      toast.error("Book already added to basket");
      return;
    }

    const book = booksList.find((b: any) => b._id === bookId);
    if (book) {
      if (book.bookType === "Reference Book" && issueType === "home") {
        toast.error("Reference books can only be read inside library");
        return;
      }
      
      dispatch(fetchBookCopies(book._id)).then((action: any) => {
        const payload = action.payload;
        const copies = Array.isArray(payload) ? payload : (payload?.data || payload || []);
        
        const availableCopy = Array.isArray(copies) ? copies.find((c: any) => c.status === "available") : null;
        
        setSelectedBooks([...selectedBooks, { 
          ...book, 
          copies: Array.isArray(copies) ? copies : [],
          selectedCopy: availableCopy ? availableCopy.copyNumber : null 
        }]);
      });
      
      setSearchBook("");
    }
  };

  const handleRemoveBook = (bookId: string) => {
    setSelectedBooks(selectedBooks.filter(b => b._id !== bookId));
  };

  const handleIssue = async () => {
    if (!selectedMemberId) {
      setErrors({ member: "Please select a member" });
      return;
    }
    if (selectedBooks.length === 0) {
      setErrors({ books: "Please add at least one book" });
      return;
    }

    try {
      for (const item of selectedBooks) {
        if (!item.selectedCopy) {
          toast.error(`Please select an available copy for ${item.title}`);
          return;
        }

        const payload: any = {
          bookId: item._id,
          copyNumber: item.selectedCopy,
          memberId: selectedMemberId,
          issueType: issueType === "home" ? "Taking Home" : "Reading Inside Library",
        };
        if (issueType === "home") payload.numberOfDays = days;
        await dispatch(issueBook(payload)).unwrap();
      }

      toast.success(`${selectedBooks.length} book(s) issued successfully`);
      dispatch(fetchStatCards());
      onClose();
    } catch (error: any) {
      toast.error(error || "Failed to issue books");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 backdrop-blur-sm" style={{ fontFamily: FONT.f1 }}>
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-start px-6 py-5 border-b border-gray-100">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Issue Books</h1>
            <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-tight">
              {issueType === "home" ? `Take Home Limit: 5 books (${homeBooksHeld} held)` : "Reading Inside: No Limit"}
            </p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all">✕</button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-6 custom-scrollbar">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Step 1: Select Member</label>
            <input
              type="text"
              placeholder="Search member ID or name..."
              value={memberSearch}
              onChange={(e) => setMemberSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2 text-xs outline-none focus:border-purple-400 mb-1"
            />
            <select
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500/10"
              value={selectedMemberId}
              onChange={(e) => {
                setSelectedMemberId(e.target.value);
                setSelectedBooks([]);
                setErrors({});
              }}
            >
              <option value="">Choose a member</option>
              {membersList.map((member: any) => {
                const heldCount = member.booksHeld || member.currentlyBorrowed || 0;
                return (
                  <option key={member._id} value={member._id}>
                    {member.memberId} - {member.name} {heldCount > 0 ? `(${heldCount} books held)` : ''}
                  </option>
                );
              })}
            </select>
            {errors.member && <p className="text-red-500 text-[10px] font-bold mt-1 uppercase">{errors.member}</p>}
          </div>

          {selectedMemberId && (
            <div className="grid grid-cols-2 gap-4 bg-purple-50/50 p-4 rounded-xl border border-purple-100">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Issue Type</label>
                <select
                  className="w-full bg-white border border-purple-100 rounded-lg px-3 py-2 text-sm text-gray-900 outline-none"
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value as any)}
                >
                  <option value="home">Taking Home</option>
                  <option value="inside">Reading Inside</option>
                </select>
              </div>
              {issueType === "home" && (
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Duration (Days)</label>
                  <input
                    type="number"
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    min={1}
                    className="w-full bg-white border border-purple-100 rounded-lg px-3 py-2 text-sm text-gray-900 outline-none"
                  />
                </div>
              )}
            </div>
          )}

          {selectedMemberId && (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Step 2: Add Books ({selectedBooks.length}/{issueType === "home" ? remainingSlots : "∞"})</label>
                <input
                  type="text"
                  placeholder="Search book title or ID..."
                  value={bookSearch}
                  onChange={(e) => setBookSearch(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2 text-xs outline-none focus:border-purple-400 mb-1"
                />
                <div className="flex gap-2">
                  <select
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm"
                    value={searchBook}
                    onChange={(e) => setSearchBook(e.target.value)}
                  >
                    <option value="">Select a book</option>
                    {booksList.map((book: any) => {
                      const availableCount = book.available !== undefined ? book.available : 0;
                      const damagedCount = book.damagedQuantity || 0;
                      const isAvailable = availableCount > 0;
                      return (
                        <option key={book._id} value={book._id} disabled={!isAvailable}>
                          {book.title} — {isAvailable ? `In Stock (${availableCount})` : `Out of Stock`} {damagedCount > 0 ? `(${damagedCount} Damaged)` : ''}
                        </option>
                      );
                    })}
                  </select>
                  <button
                    onClick={() => handleAddBook(searchBook)}
                    disabled={!searchBook || selectedBooks.length >= remainingSlots}
                    className="bg-purple-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-purple-700 disabled:bg-gray-200 transition-all"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {selectedBooks.map((item) => (
                  <div key={item._id} className="flex flex-col bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                        <p className="font-bold text-sm text-gray-900">{item.title}</p>
                        <p className="text-[10px] text-gray-400 uppercase">{item.author}</p>
                      </div>
                      <button onClick={() => handleRemoveBook(item._id)} className="text-gray-300 hover:text-red-500 transition-colors">✕</button>
                    </div>
                    <div className="mt-2 pt-2 border-t border-gray-50">
                      <select
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 text-xs"
                        value={item.selectedCopy || ""}
                        onChange={(e) => {
                          const updated = [...selectedBooks];
                          const idx = updated.findIndex(b => b._id === item._id);
                          updated[idx] = { ...updated[idx], selectedCopy: e.target.value };
                          setSelectedBooks(updated);
                        }}
                      >
                        <option value="">Choose a copy</option>
                        {(item.copies || []).map((copy: any) => (
                          <option key={copy.copyNumber} value={copy.copyNumber} disabled={copy.status !== 'available'}>
                            {copy.copyNumber} — {copy.status === 'available' ? `Available (${copy.condition || 'Good'})` : `Occupied (${copy.status})`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
                {selectedBooks.length === 0 && (
                  <div className="border border-dashed border-gray-200 rounded-xl py-8 text-center opacity-40">
                    <p className="text-xs font-bold uppercase tracking-wider">Basket Empty</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-5 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
          <div className="flex justify-between items-center gap-4">
            <button onClick={onClose} className="px-6 py-2.5 rounded-xl border border-gray-300 text-sm font-bold text-gray-700 hover:bg-gray-100 transition-all">Cancel</button>
            <button
              onClick={handleIssue}
              disabled={isLoading || selectedBooks.length === 0}
              className="flex-1 px-8 py-2.5 rounded-xl bg-purple-600 text-white text-sm font-bold hover:bg-purple-700 disabled:bg-gray-200 transition-all shadow-xl shadow-purple-100"
            >
              {isLoading ? "Processing..." : `Issue ${selectedBooks.length} Book${selectedBooks.length > 1 ? 's' : ''}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssueBook;
