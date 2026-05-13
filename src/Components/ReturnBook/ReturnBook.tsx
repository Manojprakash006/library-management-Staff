import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchAllIssues, returnBookIssue } from "../../store/features/issueBooks/issueBooksThunks";
import { fetchBooks } from "../../store/features/books/booksThunks";
import { fetchMembers } from "../../store/features/members/membersThunks";
import { fetchStatCards } from "../../store/features/dashboard/dashboardThunks";
import toast from "react-hot-toast";

type ReturnBookProps = {
  onClose: () => void;
  currentPage?: number;
  limit?: number;
  status?: string;
};

const ReturnBook: React.FC<ReturnBookProps> = ({ onClose, currentPage = 1, limit = 10, status = 'active' }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { issues, isLoading } = useSelector((state: RootState) => state.issueBooks);
  const { books } = useSelector((state: RootState) => state.books);
  const { members } = useSelector((state: RootState) => state.members);
  const [selectedIssue, setSelectedIssue] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [condition, setCondition] = useState<string>("Good");
  const [remarks, setRemarks] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchAllIssues({ limit: 1000, status: 'Active' }));
    dispatch(fetchBooks({ limit: 1000 }));
    dispatch(fetchMembers({ limit: 1000 }));
  }, [dispatch]);

  const handleReturn = async () => {
    setError(null);
    if (!selectedIssue) {
      setError("Please select an issued book to return");
      return;
    }

    try {
      await dispatch(returnBookIssue({ 
        id: selectedIssue, 
        data: { condition, remarks } 
      })).unwrap();
      
      await Promise.all([
        dispatch(fetchAllIssues({ page: currentPage, limit, status })),
        dispatch(fetchStatCards())
      ]);

      toast.success("Book returned successfully!");
      onClose();
    } catch (err: any) {
      setError(err || "Failed to return book");
      toast.error(err || "Failed to return book");
    }
  };

  const activeIssues = issues?.filter((issue: any) => !issue.returnDate && (issue.status === "Active" || issue.status === "Overdue")) || [];

  const booksMap = React.useMemo(() => {
    const map: Record<string, any> = {};
    books?.forEach((book: any) => { map[book._id] = book; });
    return map;
  }, [books]);

  const membersMap = React.useMemo(() => {
    const map: Record<string, any> = {};
    members?.forEach((member: any) => { map[member._id] = member; });
    return map;
  }, [members]);

  const getBookTitle = (issue: any) => {
    const bookObj = issue.book || issue.bookId;
    if (bookObj && typeof bookObj === "object" && bookObj.title) return bookObj.title;
    const possibleId = typeof issue.book === "string" ? issue.book : issue.bookId;
    if (possibleId && booksMap[possibleId]) return booksMap[possibleId].title;
    return "Unknown Book";
  };

  const getMemberName = (issue: any) => {
    const memberObj = issue.member || issue.memberId;
    if (memberObj && typeof memberObj === "object" && memberObj.name) return memberObj.name;
    const possibleId = typeof issue.member === "string" ? issue.member : issue.memberId;
    if (possibleId && membersMap[possibleId]) return membersMap[possibleId].name;
    return "Unknown Member";
  };

  const filteredIssues = activeIssues.filter((issue: any) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    const title = getBookTitle(issue).toLowerCase();
    const memName = getMemberName(issue).toLowerCase();
    return title.includes(term) || memName.includes(term);
  });

  return (
    <div className="bg-white w-full rounded-xl p-2">
      <div className="flex justify-between items-start pb-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Return Book</h1>
          <p className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-tight">Process book returns & check conditions</p>
        </div>
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400">✕</button>
      </div>

      <div className="space-y-4 mt-4">
        {error && <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm font-bold uppercase">{error}</div>}
        
        <div>
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Step 1: Search Issue</label>
          <input
            type="text"
            placeholder="Search by book title or member name..."
            className="w-full border border-gray-100 rounded-xl px-4 py-2.5 text-sm bg-gray-50 focus:bg-white focus:border-purple-400 outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <div className="mt-3 border border-gray-100 rounded-xl max-h-48 overflow-y-auto custom-scrollbar">
            {filteredIssues.map((issue: any) => (
              <div
                key={issue._id}
                className={`px-4 py-3 cursor-pointer border-b border-gray-50 last:border-b-0 transition-all ${selectedIssue === issue._id ? "bg-purple-50 border-l-4 border-l-purple-600" : "hover:bg-gray-50"}`}
                onClick={() => setSelectedIssue(issue._id)}
              >
                <div className="text-sm font-bold text-gray-900">{getBookTitle(issue)}</div>
                <div className="text-[10px] text-gray-400 font-bold uppercase mt-0.5">{getMemberName(issue)}</div>
              </div>
            ))}
            {filteredIssues.length === 0 && <div className="p-8 text-center text-xs text-gray-400 font-bold uppercase">No active issues found</div>}
          </div>
        </div>

        {selectedIssue && (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Step 2: Return Details</label>
              <div className="grid grid-cols-1 gap-4">
                <select
                  className="w-full border border-gray-100 rounded-xl px-4 py-2.5 text-sm bg-gray-50 outline-none focus:border-purple-400"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                >
                  <option value="Good">Good (Normal Return)</option>
                  <option value="Damaged">Damaged (Fine Applies)</option>
                  <option value="Lost">Lost (Full Price Fine)</option>
                </select>
                <textarea
                  placeholder="Add remarks about the book condition..."
                  className="w-full border border-gray-100 rounded-xl px-4 py-2.5 text-sm bg-gray-50 outline-none focus:border-purple-400 h-20 resize-none"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-gray-100">
        <button onClick={onClose} className="px-6 py-2.5 rounded-xl border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all">Cancel</button>
        <button
          onClick={handleReturn}
          disabled={isLoading || !selectedIssue}
          className="px-8 py-2.5 rounded-xl bg-green-600 text-white text-sm font-bold hover:bg-green-700 shadow-xl shadow-green-100 transition-all disabled:opacity-50"
        >
          {isLoading ? "Processing..." : "Complete Return"}
        </button>
      </div>
    </div>
  );
};

export default ReturnBook;
