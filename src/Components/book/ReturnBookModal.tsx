import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FONT, COLORS } from "../../constant/Constant";
import { fetchActiveIssueByBookId, returnBookIssue } from "../../store/features/issueBooks/issueBooksThunks";
import type { RootState, AppDispatch } from "../../store/store";
import toast from "react-hot-toast";

type Props = {
  onClose: () => void;
  book: any;
  onSuccess?: () => void;
};

const ReturnBookModal: React.FC<Props> = ({ onClose, book, onSuccess }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { activeIssueForBook, isLoading } = useSelector((state: RootState) => state.issueBooks);
  
  const [condition, setCondition] = useState("Good");
  const [remarks, setRemarks] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (book?._id) {
      dispatch(fetchActiveIssueByBookId(book._id));
    }
  }, [dispatch, book]);

  const handleReturn = async () => {
    if (!activeIssueForBook) {
      toast.error("No active issue found for this book.");
      return;
    }

    setIsSubmitting(true);
    try {
      await dispatch(returnBookIssue({
        id: activeIssueForBook._id,
        data: { condition, remarks }
      })).unwrap();
      
      toast.success("Book returned successfully!");
      if (onSuccess) onSuccess();
      onClose();
    } catch (error: any) {
      toast.error(error || "Failed to return book");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center px-4 z-50" style={{ fontFamily: FONT.f1 }}>
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Return Book</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">✕</button>
        </div>

        {isLoading && !activeIssueForBook ? (
          <div className="py-10 text-center text-gray-500">Loading issue details...</div>
        ) : !activeIssueForBook ? (
          <div className="py-10 text-center text-red-500">Error: Could not find active issue for this book.</div>
        ) : (
          <div className="space-y-6">
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <p className="text-sm text-blue-600 font-medium mb-1">Book Information</p>
              <h3 className="font-bold text-gray-800">{book.title}</h3>
              <p className="text-xs text-gray-500">ID: {book.bookId}</p>
              <div className="mt-2 pt-2 border-t border-blue-100 flex justify-between text-xs">
                <span className="text-gray-600">Issued to: <span className="font-semibold text-gray-800">{activeIssueForBook.memberId?.name || "Member"}</span></span>
                <span className="text-gray-600">Date: <span className="font-semibold text-gray-800">{new Date(activeIssueForBook.issueDate).toLocaleDateString()}</span></span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Return Condition</label>
              <select
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
              >
                <option value="Good">Good (Normal Condition)</option>
                <option value="Damaged">Damaged (Needs Repair)</option>
                <option value="Lost">Lost (Missing)</option>
              </select>
              {condition === 'Lost' && (
                <p className="text-[10px] text-red-500 font-bold uppercase">* Full book price will be charged as fine</p>
              )}
              {condition === 'Damaged' && (
                <p className="text-[10px] text-orange-500 font-bold uppercase">* 50% of book price will be charged as fine</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Remarks / Notes</label>
              <textarea
                placeholder="Enter details about the book's condition..."
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm h-24 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleReturn}
                disabled={isSubmitting}
                className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-xl text-sm font-semibold hover:bg-purple-700 disabled:opacity-50 transition-all shadow-md shadow-purple-200"
              >
                {isSubmitting ? "Processing..." : "Confirm Return"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReturnBookModal;
