import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Eye, Check, X } from "lucide-react";
import { COLORS, FONT as FONTS } from "../../constant/Constant";
import Pendingbook from "../../Components/request/Pendingbook";
import ApproveBook from "../../Components/request/Approverequest";
import RejectBook from "../../Components/request/Rejectbook";
import type { AppDispatch, RootState } from "../../store/store";
import { fetchAllRequests, fetchPendingRequestsCount } from "../../store/slices/requestsSlice";
import { fetchBooks } from "../../store/features/books/booksThunks";
import { fetchMembers } from "../../store/features/members/membersThunks";
import IssueBook from "../../Components/IssueBook/IssueBook";
import Pagination from "../../Components/shared/Pagination";
import SuggestionsList from "../../components/request/SuggestionsList";
import LogSuggestionPopup from "../../components/request/LogSuggestionPopup";
import { socketService } from "../../api/socketService";
import { usePermissions } from "../../hooks/usePermissions";

const BooksRequest = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { checkPermission } = usePermissions();
  const { requests, pendingCount, isLoading, error, total, page, limit, totalPages } = useSelector((state: RootState) => state.requests);
  const { books, isLoading: isLoadingBooks } = useSelector((state: RootState) => state.books);
  const { members, isLoading: isLoadingMembers } = useSelector((state: RootState) => state.members);

  const [showPendingbook, setshowPendingbook] = useState(false);
  const [showApprovebook, setshowApprovebook] = useState(false);
  const [showRejectbook, setshowRejectbook] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [showIssueBook, setShowIssueBook] = useState(false);
  const [showLogSuggestion, setShowLogSuggestion] = useState(false);
  const [activeTab, setActiveTab] = useState<'pending' | 'history' | 'suggestions'>('pending');

  const [searchTerm, setSearchTerm] = useState("");


  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    // Reset page to 1 on tab change or search
    setCurrentPage(1);
  }, [activeTab]);

  useEffect(() => {
    dispatch(fetchAllRequests({
      page: currentPage,
      limit: limit,
      status: activeTab === 'pending' ? 'Pending' : 'Approved,Rejected,Cancelled',
      search: searchTerm
    }));
    dispatch(fetchPendingRequestsCount());
  }, [dispatch, activeTab, currentPage, searchTerm]);

  useEffect(() => {
    dispatch(fetchBooks({ page: 1, limit: 1000 }));
    dispatch(fetchMembers({ page: 1, limit: 1000 }));

    const refreshData = () => {
      dispatch(fetchAllRequests({
        page: 1,
        limit: limit,
        status: activeTab === 'pending' ? 'Pending' : 'Approved,Rejected,Cancelled',
        search: searchTerm
      }));
      dispatch(fetchPendingRequestsCount());
    };

    socketService.on('newNotification', (notification: any) => {
      if (notification.type?.includes('REQUEST')) {
        refreshData();
      }
    });

    socketService.on('REQUEST_CREATED', refreshData);
    socketService.on('REQUESTS_UPDATED', refreshData);

    return () => {
      socketService.off('newNotification');
      socketService.off('REQUEST_CREATED');
      socketService.off('REQUESTS_UPDATED');
    };
  }, [dispatch, activeTab, searchTerm]);

  const booksMap = useMemo(() => {
    const map: Record<string, any> = {};
    books?.forEach((book: any) => {
      map[book._id] = book;
    });
    return map;
  }, [books]);

  const membersMap = useMemo(() => {
    const map: Record<string, any> = {};
    members?.forEach((member: any) => {
      map[member._id] = member;
    });
    return map;
  }, [members]);

  const handleOpenApprove = (id: string) => {
    setSelectedRequestId(id);
    setshowApprovebook(true);
  };

  const handleOpenReject = (id: string) => {
    setSelectedRequestId(id);
    setshowRejectbook(true);
  };

  const handleViewPending = (id: string) => {
    setSelectedRequestId(id);
    setshowPendingbook(true);
  };

  const getBookDetails = (item: any) => {
    // 1. Prioritize enriched book object from backend
    if (item.book && typeof item.book === 'object') {
      return {
        title: item.book.title || item.book.bookTitle || "N/A",
        author: item.book.author || "N/A"
      };
    }

    // 2. Fallback to existing logic
    const bookObj = item.bookId;
    if (bookObj && typeof bookObj === 'object' && bookObj.title) {
      return {
        title: bookObj.title,
        author: bookObj.author || "N/A" 
      };
    }

    const id = (typeof item?.book === 'string' ? item.book : null) ||
      (typeof item?.bookId === 'string' ? item.bookId : null);

    if (id && booksMap[id]) {
      return {
        title: booksMap[id].title || "N/A",
        author: booksMap[id].author || "N/A"
      };
    }

    return {
      title: isLoadingBooks ? "Loading..." : item.bookTitle || "N/A",
      author: isLoadingBooks ? "Loading..." : item.bookAuthor || "N/A"
    };
  };

  const getMemberDetails = (item: any) => {
    // 1. Prioritize enriched member object from backend
    if (item.member && typeof item.member === 'object') {
      return {
        name: item.member.name || item.member.fullName || "N/A",
        memberId: item.member.memberId || "N/A",
        email: item.member.email || "N/A",
        phone: item.member.phoneNumber || item.member.phone || "N/A"
      };
    }

    // 2. Fallback to existing logic
    const memberObj = item.memberId;
    if (memberObj && typeof memberObj === 'object' && memberObj.name) {
      return {
        name: memberObj.name,
        memberId: memberObj.memberId || "N/A",
        email: memberObj.email || "N/A",
        phone: memberObj.phoneNumber || memberObj.phone || "N/A"
      };
    }

    const id = (typeof item?.member === 'string' ? item.member : null) ||
      (typeof item?.memberId === 'string' ? item.memberId : null);

    if (id && membersMap[id]) {
      const found = membersMap[id];
      return {
        name: found.name || "N/A",
        memberId: found.memberId || "N/A",
        email: found.email || "N/A",
        phone: found.phoneNumber || found.phone || "N/A"
      };
    }

    return {
      name: isLoadingMembers ? "Loading..." : "N/A",
      memberId: isLoadingMembers ? "..." : "N/A",
      email: isLoadingMembers ? "..." : "N/A",
      phone: isLoadingMembers ? "..." : "N/A"
    };
  };

  const getActiveIssuesCount = (item: any) => {
    if (item.currentlyBorrowed !== undefined) {
      return item.currentlyBorrowed;
    }
    if (item.activeBookIds && Array.isArray(item.activeBookIds)) {
      return item.activeBookIds.length;
    }
    return 0;
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/ /g, '-');
  };

  const rawRequestsList = [...(requests || [])].sort((a: any, b: any) => {
    const dateA = new Date(a.requestDate || a.createdAt || 0).getTime();
    const dateB = new Date(b.requestDate || b.createdAt || 0).getTime();
    return dateB - dateA;
  });


  const requestsList = useMemo(() => {
    if (!rawRequestsList) return [];
    
    // Safety Net: Client-side filtering in case server returns mixed data
    return rawRequestsList.filter((item: any) => {
      const status = item.status?.toLowerCase() || '';
      if (activeTab === 'pending') {
        return status.includes('pending');
      } else {
        // History tab: show everything EXCEPT pending
        return !status.includes('pending');
      }
    });
  }, [rawRequestsList, activeTab]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const displayPendingCount = typeof pendingCount === 'object' ? (pendingCount as any)?.count : (pendingCount || 0);

  return (
    <div className="w-full rounded-xl bg-white p-4 overflow-x-auto">
      <div className="mb-6 flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h2 className="text-xl font-bold text-gray-800">Online Book Requests</h2>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder={`Search ${activeTab === 'pending' ? 'pending' : 'history'}...`}
                className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            {checkPermission('CAN_MANAGE_ISSUES') ? (
              <>
                <button
                  className="w-full sm:w-auto rounded-lg bg-purple-600 px-4 py-2 text-sm text-white whitespace-nowrap hover:bg-purple-700 transition-all font-bold shadow-md shadow-purple-100"
                  onClick={() => setShowLogSuggestion(true)}
                >
                  + Log Suggestion
                </button>
                <button
                  className="w-full sm:w-auto rounded-lg bg-black px-4 py-2 text-sm text-white whitespace-nowrap"
                  onClick={() => setShowIssueBook(true)}
                >
                  + Issue Book
                </button>
              </>
            ) : (
              <div className="w-full sm:w-auto px-4 py-2 bg-gray-100 text-gray-400 rounded-lg text-sm font-bold text-center cursor-not-allowed">
                Issue (Restricted)
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center border-b border-gray-100">
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-6 py-3 text-sm font-semibold transition-all relative ${activeTab === 'pending' ? 'text-pink-600' : 'text-gray-500 hover:text-gray-700'
              }`}
          >
            Pending Requests
            <span className="ml-2 rounded-full bg-pink-100 px-2 py-0.5 text-[11px] font-bold text-pink-700">
              {displayPendingCount}
            </span>
            {activeTab === 'pending' && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-pink-600 rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-6 py-3 text-sm font-semibold transition-all relative ${activeTab === 'history' ? 'text-pink-600' : 'text-gray-500 hover:text-gray-700'
              }`}
          >
            Request History
            {activeTab === 'history' && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-pink-600 rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('suggestions')}
            className={`px-6 py-3 text-sm font-semibold transition-all relative ${activeTab === 'suggestions' ? 'text-pink-600' : 'text-gray-500 hover:text-gray-700'
              }`}
          >
            Book Suggestions
            {activeTab === 'suggestions' && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-pink-600 rounded-full" />
            )}
          </button>
        </div>
      </div>

      {error && <p className="text-center text-red-500 py-8">{error}</p>}

      {activeTab === 'suggestions' ? (
        <SuggestionsList members={members} />
      ) : (
        <>
          {!error && (
            <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-4 md:grid-cols-7 bg-gray-50 border-b border-gray-200 px-2 py-3 text-sm font-medium text-gray-700 items-center">
                <p>Request ID</p>
                <p>Book Info</p>
                <p>Member Info</p>
                <p>Type</p>
                <p>Requested On</p>
                <p>Status</p>
                <p className="text-center">Actions / Date</p>
              </div>
              <div className="divide-y divide-gray-200 max-h-150 overflow-y-auto custom-scrollbar">
                {isLoading && requests.length === 0 ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <div key={`skeleton-${i}`} className="grid grid-cols-1 sm:grid-cols-4 md:grid-cols-7 items-start py-5 px-2 gap-3 animate-pulse">
                      <div className="h-4 w-16 bg-gray-200 rounded"></div>
                      <div className="space-y-2">
                        <div className="h-4 w-32 bg-gray-200 rounded"></div>
                        <div className="h-3 w-24 bg-gray-100 rounded"></div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-4 w-28 bg-gray-200 rounded"></div>
                        <div className="h-3 w-36 bg-gray-100 rounded"></div>
                      </div>
                      <div className="h-5 w-20 bg-gray-200 rounded-md"></div>
                      <div className="h-4 w-24 bg-gray-100 rounded"></div>
                      <div className="h-6 w-20 bg-gray-200 rounded-full"></div>
                      <div className="flex justify-center gap-2">
                        <div className="h-8 w-8 bg-gray-100 rounded-lg"></div>
                        <div className="h-8 w-8 bg-gray-100 rounded-lg"></div>
                      </div>
                    </div>
                  ))
                ) : (
                  requestsList.map((item: any, index: number) => {
                    const bookDetails = getBookDetails(item);
                    const memberDetails = getMemberDetails(item);
                    const activeIssuesCount = getActiveIssuesCount(item);
                    const requestDate = item.requestDate || item.requestedOn || item.createdAt;
                    const requestId = item.requestId || item._id?.slice(-6);

                    return (
                      <div
                        key={`${item._id || 'req'}-${index}`}
                        className="grid grid-cols-1 sm:grid-cols-4 md:grid-cols-7 items-start py-5 px-2 text-sm gap-3 hover:bg-gray-50 transition-colors"
                      >
                        <p className="font-medium">{requestId}</p>
                        <div>
                          <p className="font-semibold">{bookDetails.title}</p>
                          <p className="text-xs text-gray-500 italic">by {bookDetails.author}</p>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">
                            {memberDetails.name}{" "}
                            <span className="text-xs text-gray-500 font-normal">(ID: {memberDetails.memberId})</span>
                          </p>
                          <p className="text-xs text-gray-500">{memberDetails.email}</p>
                          <p className="text-xs text-gray-500">{memberDetails.phone}</p>
                          <span className="mt-1 inline-block rounded-full bg-blue-50 px-2 py-0.5 text-[10px] text-blue-700 font-medium">
                            {activeIssuesCount} Active Issues
                          </span>
                        </div>
                        <div>
                          <span className={`px-2 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider ${item.requestType?.includes("Home") ? "bg-purple-100 text-purple-700" : "bg-cyan-100 text-cyan-700"
                            }`}>
                            {item.requestType || "N/A"}
                          </span>
                        </div>
                        <p className="text-gray-600 font-medium">{formatDate(requestDate)}</p>
                        <div>
                          <span className={`rounded-full px-3 py-1 text-xs text-white ${item.status?.toLowerCase().includes("rejected") ? "bg-red-500" :
                            item.status?.toLowerCase().includes("pending") ? "bg-yellow-500" :
                              item.status?.toLowerCase().includes("approved") ? "bg-green-500" :
                                item.status?.toLowerCase().includes("issued") ? "bg-blue-600" :
                                  item.status?.toLowerCase().includes("returned") ? "bg-teal-500" : "bg-gray-500"
                            }`}>
                            {item.status || "Unknown"}
                          </span>
                        </div>
                        <div className="flex justify-start md:justify-center gap-2">
                          {item.status?.toLowerCase().includes("pending") && (
                            <>
                              <button
                                className="rounded-lg border border-gray-200 p-2 hover:bg-gray-100 text-gray-600 transition-colors"
                                onClick={() => handleViewPending(item._id)}
                                title="View request"
                              >
                                <Eye className="h-4 w-4" />
                              </button>

                              {checkPermission('CAN_APPROVE_REQUESTS') ? (
                                <>
                                  <button
                                    className="rounded-lg bg-green-500 p-2 hover:bg-green-600 text-white transition-colors shadow-sm"
                                    onClick={() => handleOpenApprove(item._id)}
                                    title="Approve request"
                                  >
                                    <Check className="h-4 w-4" />
                                  </button>

                                  <button
                                    className="rounded-lg bg-red-500 p-2 hover:bg-red-600 text-white transition-colors shadow-sm"
                                    onClick={() => handleOpenReject(item._id)}
                                    title="Reject request"
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                </>
                              ) : (
                                <span className="text-[10px] text-gray-400 font-bold italic">No Approval Access</span>
                              )}
                            </>
                          )}

                          {!item.status?.toLowerCase().includes("pending") && (
                            <div className="flex flex-col items-center gap-1">
                              <div className="flex flex-col items-center">
                                <span className="text-[10px] text-gray-400 uppercase font-bold text-center">Processed On</span>
                                <span className={`rounded-lg px-3 py-1 text-xs border ${item.status?.toLowerCase() === 'rejected' ? 'bg-red-50 border-red-100 text-red-600' : 'bg-green-50 border-green-100 text-green-600'
                                  }`}>
                                  {formatDate(item.processedDate || item.updatedAt)}
                                </span>
                              </div>
                              {item.processedBy && (
                                <div className="flex flex-col items-center">
                                  <span className="text-[10px] text-gray-400 uppercase font-bold text-center">By Staff</span>
                                  <span className="text-xs font-medium text-gray-600">
                                    {typeof item.processedBy === 'object' ? item.processedBy.fullName : 'Admin'}
                                  </span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
                {!isLoading && requestsList.length === 0 && (
                  <div className="py-8 text-center text-gray-500">No requests found</div>
                )}
              </div>
            </div>
          )}

          {total > 0 && (
            <div className="mt-4">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                totalEntries={total}
                limit={limit}
              />
            </div>
          )}
        </>
      )}

      {showLogSuggestion && (
        <LogSuggestionPopup 
          onClose={() => setShowLogSuggestion(false)}
          onSuccess={() => {
            if (activeTab === 'suggestions') {
              window.location.reload(); 
            }
          }}
        />
      )}

      {showPendingbook && selectedRequestId && (
        <Pendingbook
          onClose={() => setshowPendingbook(false)}
          request={requestsList.find((r: any) => r._id === selectedRequestId)}
        />
      )}
      {showApprovebook && selectedRequestId && (
        <ApproveBook
          onClose={() => setshowApprovebook(false)}
          request={requestsList.find((r: any) => r._id === selectedRequestId)}
        />
      )}
      {showRejectbook && selectedRequestId && (
        <RejectBook
          onClose={() => setshowRejectbook(false)}
          request={requestsList.find((r: any) => r._id === selectedRequestId)}
        />
      )}

      {showIssueBook && (
        <IssueBook onClose={() => setShowIssueBook(false)} />
      )}
    </div>
  );
};

export default BooksRequest;
