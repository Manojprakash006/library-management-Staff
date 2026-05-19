import { X } from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import pending from "../../assets/pending.png";
import openbook from "../../assets/open book.png";
import memberIcon from "../../assets/userblue.png";
import React, { useMemo } from "react";

interface RequestDetailsModalProps {
  onClose: () => void;
  request?: {
    _id?: string;
    requestId?: string;
    requestDate?: string;
    status?: string;
    createdAt?: string;
    bookId?: string | { _id?: string; bookId?: string; title?: string; author?: string; category?: string; location?: string; rackNumber?: string; shelfNumber?: string; status?: string };
    memberId?: string | { _id?: string; memberId?: string; name?: string; email?: string; phone?: string; address?: string; memberSince?: string };
    book?: any;
    member?: any;
    currentlyBorrowed?: number;
    totalHistory?: number;
  };
}

const Pendingbook: React.FC<RequestDetailsModalProps> = ({ onClose, request = {} }) => {
  const { books } = useSelector((state: RootState) => state.books);
  const { members } = useSelector((state: RootState) => state.members);

  // Create lookup maps
  const booksMap = useMemo(() => {
    const map: Record<string, any> = {};
    books?.forEach((b: any) => { map[b._id] = b; });
    return map;
  }, [books]);

  const membersMap = useMemo(() => {
    const map: Record<string, any> = {};
    members?.forEach((m: any) => { map[m._id] = m; });
    return map;
  }, [members]);

  // Get book data - check both populated object and ID lookup
  const getBookData = () => {
    // 1. Check if 'book' is a populated object
    if (request?.book && typeof request.book === 'object' && request.book.title) {
      return request.book;
    }

    // 2. Check if 'bookId' is a populated object
    const bookIdObj = request?.bookId;
    if (bookIdObj && typeof bookIdObj === 'object' && bookIdObj.title) {
      return bookIdObj;
    }

    // 3. Fallback to lookup using ID
    const id = (typeof request?.book === 'string' ? request.book : null) ||
               (typeof request?.bookId === 'string' ? request.bookId : null);

    if (id) {
      return booksMap[id] || null;
    }

    return null;
  };

  // Get member data - check both populated object and ID lookup
  const getMemberData = () => {
    // 1. Check if 'member' is a populated object
    if (request?.member && typeof request.member === 'object' && request.member.name) {
      return request.member;
    }

    // 2. Check if 'memberId' is a populated object
    const memberIdObj = request?.memberId;
    if (memberIdObj && typeof memberIdObj === 'object' && memberIdObj.name) {
      return memberIdObj;
    }

    // 3. Fallback to lookup using ID
    const id = (typeof request?.member === 'string' ? request.member : null) ||
               (typeof request?.memberId === 'string' ? request.memberId : null);

    if (id) {
      return membersMap[id] || null;
    }

    return null;
  };

  const book = getBookData() || {};
  const member = getMemberData() || {};
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '-';
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return '-';
      return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch {
      return '-';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-4xl rounded-3xl bg-white p-6 shadow-lg max-h-[90vh] overflow-y-auto scrollbar-hide">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 ">
            <img src={pending} alt="" className="w-8 h-8     rounded-lg" />
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Request Details
              </h2>
              <p className="text-sm text-gray-500">
                Complete information about this book request
              </p>
            </div>
          </div>

          <button onClick={onClose}>
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>
        <div className="mt-6 bg-gradient-to-r from-orange-500 to-orange-400 text-white rounded-xl p-4 flex items-center gap-3">
          <div className="bg-white/100 p-2 rounded-lg">
            <img src={pending} alt="" className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-semibold">PENDING APPROVAL</h3>
            <p className="text-sm opacity-90">
              Awaiting admin review and decision
            </p>
          </div>
        </div>
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <img src={pending} alt="" className="w-5 h-5" />
            <h3 className="text-sm font-semibold">Request Information</h3>
          </div>

          <div className="bg-gray-50  border border-gray-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Request ID</p>
              <p className="font-medium">#{request?.requestId || request?._id || 'N/A'}</p>
            </div>

            <div>
              <p className="text-gray-500">Request Date</p>
              <p className="font-medium">{formatDate(request?.requestDate || request?.createdAt)}</p>
            </div>

            <div>
              <p className="text-gray-500">Status</p>
              <span className="inline-block bg-orange-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                {request?.status || 'PENDING'}
              </span>
            </div>
          </div>
        </div>
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <img src={openbook} alt="" className="w-5 h-5" />
            <h3 className="text-sm font-semibold">Requested Book</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Book ID</p>
              <p className="font-medium">{book?.bookId || book?._id || 'N/A'}</p>
            </div>

            <div>
              <p className="text-gray-500">Title</p>
              <p className="font-medium">{book?.title || '-'}</p>
            </div>

            <div>
              <p className="text-gray-500">Author</p>
              <p className="font-medium">{book?.author || '-'}</p>
            </div>

            <div>
              <p className="text-gray-500">Location</p>
              <p className="font-medium">{book?.location || book?.rackNumber || '-'}</p>
            </div>
            <div>
              <p className="text-gray-500">Category</p>
              <p className="font-medium">{book?.category || '-'}</p>
            </div>

            <div >
              <p className="text-gray-500">Current Status</p>
              <span className="inline-block bg-green-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                {book?.status || 'Available'}
              </span>
            </div>
          </div>
        </div>
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <img src={memberIcon} alt="" className="w-5 h-5" />
            <h3 className="text-sm font-semibold">Member Information</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Member ID</p>
              <p className="font-medium">{member?.memberId || member?._id || 'N/A'}</p>
            </div>

            <div>
              <p className="text-gray-500">Name</p>
              <p className="font-medium">{member?.name || '-'}</p>
            </div>

            <div>
              <p className="text-gray-500">Email</p>
              <p className="font-medium">{member?.email || '-'}</p>
            </div>

            <div>
              <p className="text-gray-500">Phone</p>
              <p className="font-medium">{member?.phone || member?.mobile || member?.contact || member?.phno || '-'}</p>
            </div>

            <div>
              <p className="text-gray-500">Member Since</p>
              <p className="font-medium">{formatDate(member?.memberSince || member?.joined || member?.createdAt)}</p>
            </div>
            <div>
              <p className="text-gray-500">Address</p>
              <p className="font-medium">{member?.address || '-'}</p>
            </div>
          </div>
        </div>
        <div className="mt-6">
          <h3 className="text-sm font-semibold mb-3">Borrowing Status</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-indigo-50 rounded-xl p-4">
              <p className="text-sm text-gray-500">Currently Borrowed</p>
              <p className="text-2xl font-semibold text-indigo-600">{request?.currentlyBorrowed || 0}</p>
              <p className="text-xs text-gray-500">Active book(s)</p>
            </div>

            <div className="bg-purple-50 rounded-xl p-4">
              <p className="text-sm text-gray-500">Total History</p>
              <p className="text-2xl font-semibold text-purple-600">{request?.totalHistory || 0}</p>
              <p className="text-xs text-gray-500">Book(s) borrowed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pendingbook;