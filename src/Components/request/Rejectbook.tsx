import React, { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import bookIcon from "../../assets/booksss.png";
import reject from "../../assets/reject.png"
import type { AppDispatch, RootState } from "../../store/store";
import { rejectBookRequest, fetchPendingRequestsCount } from "../../store/slices/requestsSlice";
import toast from "react-hot-toast";

type Props = {
  onClose: () => void;
  request?: {
    _id?: string;
    requestId?: string;
    book?: any;
    bookId?: any;
    member?: any;
    memberId?: any;
  };
};

const DeclineRentalRequest: React.FC<Props> = ({ onClose, request = {} }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { isLoading } = useSelector((state: RootState) => state.requests);


  const { books } = useSelector((state: RootState) => state.books);

  const booksMap = useMemo(() => {
    const map: Record<string, any> = {};
    books?.forEach((b: any) => { map[b._id] = b; });
    return map;
  }, [books]);

  const getBookData = () => {
    if (request?.book && typeof request.book === 'object' && request.book.title) {
      return request.book;
    }

    const bookIdObj = request?.bookId;
    if (bookIdObj && typeof bookIdObj === 'object' && bookIdObj.title) {
      return bookIdObj;
    }

    const id = (typeof request?.book === 'string' ? request.book : null) ||
               (typeof request?.bookId === 'string' ? request.bookId : null);

    if (id) {
      return booksMap[id] || null;
    }

    return null;
  };

  const book = getBookData() || {};
  const requestId = request?._id || '';



  const handleReject = async () => {
    if (!requestId) {
      toast.error("No request selected");
      return;
    }

    try {
      await dispatch(rejectBookRequest(requestId)).unwrap();
      toast.success("Request rejected successfully!");
      dispatch(fetchPendingRequestsCount());
      onClose();
    } catch (error) {
      console.error("Failed to reject request:", error);
      toast.error("Failed to reject request. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-3">
      <div className="bg-white rounded-2xl w-full  max-w-md max-h-[90vh] overflow-y-auto scrollbar-hide shadow-2xl flex flex-col">
        <div className="flex justify-between bg-pink-200 items-center px-4 py-3">
          <div>
            <h2 className="font-semibold text-lg text-black">
              Decline Rental Request
            </h2>
            <p className="text-sm text-gray-600">
              Provide a reason and next availability date for the book
            </p>
          </div>
          <button onClick={onClose} className="text-xl text-gray-600">×</button>
        </div>
        <div className="bg-white p-4 space-y-4">
          <div className="flex items-center gap-3 border border-gray-200 rounded-lg p-3 shadow-lg">
            <img src={bookIcon} className="w-8 h-8" />
            <div>
              <p className="font-semibold">{book?.title || 'Unknown Title'}</p>
              <p className="text-sm text-gray-500">{book?.author || 'Unknown Author'}</p>
            </div>
          </div>
          <div className="space-y-3">

            <div className="rounded-xl border border-red-100 bg-red-50 p-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>

                <p className="font-semibold text-red-700">
                  Request Action
                </p>
              </div>

              <p className="text-sm text-gray-700 mt-2 leading-6">
                You are about to decline this Book request. This action will update
                the request status and remove it from the active approval queue.
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-700">
                  Current Request State
                </p>

                <span className="px-2 py-1 rounded-full bg-orange-100 text-orange-600 text-xs">
                  Pending Request
                </span>
              </div>

              <p className="text-sm text-gray-500 mt-2">
                Please confirm before proceeding with the rejection process.
              </p>
            </div>

          </div>
          <div className="flex justify-between gap-3 pt-3">
            <button
              onClick={onClose}
              className="w-1/2 border border-gray-300 rounded-lg py-2 text-sm hover:bg-gray-100">
              Cancel
            </button>

            <button
              onClick={handleReject}
              disabled={isLoading}
              className="w-1/2 bg-red-600 text-white rounded-lg py-2 text-sm flex items-center justify-center gap-2 hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed" >
              <img src={reject} alt="" className="h-4 w-4" />
              {isLoading ? "Processing..." : "Send Decline Email"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DeclineRentalRequest;