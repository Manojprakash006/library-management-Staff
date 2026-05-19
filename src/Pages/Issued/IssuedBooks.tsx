import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { fetchAllIssues, returnBookIssue } from "../../store/features/issueBooks/issueBooksThunks";
import { fetchBooks } from "../../store/features/books/booksThunks";
import { fetchMembers } from "../../store/features/members/membersThunks";
import { fetchStatCards } from "../../store/features/dashboard/dashboardThunks";
import toast from "react-hot-toast";
import Pagination from "../../Components/shared/Pagination";

import IssueBook from "../../Components/IssueBook/IssueBook";
import ReturnBook from "../../Components/ReturnBook/ReturnBook";
import { CheckCircle, Search, Filter, BookOpen } from "lucide-react";
import { socketService } from "../../api/socketService";
import { COLORS, FONT } from "../../constant/Constant";
import { usePermissions } from "../../hooks/usePermissions";

const IssuedBooks: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { issues, isLoading: issuesLoading, total, page, limit, totalPages } = useSelector((state: RootState) => state.issueBooks);
  const { books } = useSelector((state: RootState) => state.books);
  const { members } = useSelector((state: RootState) => state.members);
  const [issueModal, setIssueModal] = useState(false);
  const [returnModal, setReturnModal] = useState(false);
  const { checkPermission } = usePermissions();
  const [activeTab, setActiveTab] = useState<'Active' | 'Returned' | 'Damaged' | 'Lost'>('Active');
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(fetchAllIssues({ 
      page: 1, 
      limit: 10, 
      status: activeTab.toLowerCase(),
      search: searchTerm 
    }));
    dispatch(fetchBooks({ limit: 1000 }));
    dispatch(fetchMembers({ limit: 1000 }));
  }, [dispatch, activeTab]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      dispatch(fetchAllIssues({ 
        page: 1, 
        limit: 10, 
        status: activeTab,
        search: searchTerm 
      }));
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [dispatch, activeTab, searchTerm]);

  useEffect(() => {
    const refreshIssues = () => {
      dispatch(fetchAllIssues({ page, limit, status: activeTab, search: searchTerm }));
      dispatch(fetchStatCards());
    };
    socketService.on('ISSUES_UPDATED', refreshIssues);
    return () => { socketService.off('ISSUES_UPDATED', refreshIssues); };
  }, [dispatch, page, limit, activeTab, searchTerm]);

  const handlePageChange = (newPage: number) => {
    dispatch(fetchAllIssues({ page: newPage, limit, status: activeTab, search: searchTerm }));
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const getStatusDisplay = (issue: any) => {
    const now = new Date();
    const dueDate = issue.dueDate ? new Date(issue.dueDate) : null;
    const returnDate = issue.returnDate ? new Date(issue.returnDate) : null;

    if (returnDate || issue.status === "Returned") return { text: "Returned", isOverdue: false, color: "bg-gray-100 text-gray-600" };
    if (issue.status === "Overdue" || (dueDate && now > dueDate)) {
      const days = issue.daysOverdue || Math.ceil((now.getTime() - (dueDate?.getTime() || 0)) / (1000 * 60 * 60 * 24));
      return { text: `Overdue (${days}d)`, isOverdue: true, color: "bg-red-100 text-red-600" };
    }
    return { text: "Active", isOverdue: false, color: "bg-green-100 text-green-700" };
  };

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

  return (
    <div className="p-4 sm:p-8 min-h-screen" style={{ fontFamily: FONT.f1 }}>
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h2 className="font-bold text-2xl text-gray-900">Issued Books</h2>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Manage current and past issue records</p>
        </div>
        
        <div className="flex flex-1 max-w-md w-full relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-purple-500" />
          <input
            type="text"
            placeholder="Search book or member..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-100 bg-white shadow-sm outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/10 text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          {checkPermission('CAN_MANAGE_ISSUES') ? (
            <>
              <button className="flex-1 sm:flex-none bg-green-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-xl shadow-green-100 hover:bg-green-700 transition-all active:scale-95"
                onClick={() => setReturnModal(true)}>
                + Return Book
              </button>
              <button className="flex-1 sm:flex-none bg-[#0A0A0A] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-xl shadow-gray-100 hover:bg-gray-800 transition-all active:scale-95"
                onClick={() => setIssueModal(true)}>
                + Issue Book
              </button>
            </>
          ) : (
            <div className="flex-1 sm:flex-none bg-gray-100 text-gray-400 px-6 py-2.5 rounded-xl text-xs font-bold border border-gray-200 flex items-center justify-center">
              Action Restricted (Circulation Only)
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-6 mb-8 border-b border-gray-100 px-2 overflow-x-auto custom-scrollbar whitespace-nowrap">
        {(['Active', 'Returned', 'Damaged', 'Lost'] as const).map((tab) => (
          <button
            key={tab}
            className={`pb-4 px-2 text-sm font-bold transition-all relative ${activeTab === tab ? 'text-[#4F39F6]' : 'text-gray-400 hover:text-gray-600'}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab} {tab === 'Active' || tab === 'Returned' ? 'Issues' : 'Books'}
            {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#4F39F6] rounded-full animate-in slide-in-from-bottom-1" />}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50/50 text-gray-400 uppercase text-[10px] font-bold tracking-widest border-b border-gray-100 text-left">
                <th className="py-4 px-6">Book Title</th>
                <th className="py-4 px-6">Member</th>
                <th className="py-4 px-6">Issued On</th>
                <th className="py-4 px-6">Due Date</th>
                <th className="py-4 px-6">Type</th>
                <th className="py-4 px-6">Overdue Fine</th>
                {activeTab !== 'Active' && <th className="py-4 px-6">Condition Fine</th>}
                {activeTab !== 'Active' && <th className="py-4 px-6">Returned On</th>}
                {activeTab !== 'Active' && <th className="py-4 px-6">Condition</th>}
                {(activeTab === 'Damaged' || activeTab === 'Lost') && <th className="py-4 px-6">Reason / Remarks</th>}
                <th className="py-4 px-6">Status</th>
                {activeTab === 'Active' && <th className="py-4 px-6 text-center">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {issues.map((issue: any) => {
                const status = getStatusDisplay(issue);
                return (
                  <tr key={issue._id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="py-4 px-6">
                      <p className="font-bold text-gray-900">{getBookTitle(issue)}</p>
                      <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight">ID: {issue._id.slice(-6)}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-medium text-gray-700">{getMemberName(issue)}</p>
                    </td>
                    <td className="py-4 px-6 text-gray-500 font-medium">{formatDate(issue.issueDate)}</td>
                    <td className={`py-4 px-6 font-bold ${status.isOverdue ? "text-red-600" : "text-gray-500"}`}>
                      {formatDate(issue.dueDate)}
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-[10px] font-bold uppercase px-2 py-1 bg-gray-100 text-gray-500 rounded-md">{issue.issueType}</span>
                    </td>
                    <td className="py-4 px-6">
                      {(issue.overdueFine || 0) > 0 ? <span className="font-bold text-red-600">₹{issue.overdueFine}</span> : <span className="text-gray-300">-</span>}
                    </td>
                    {activeTab !== 'Active' && (
                      <>
                        <td className="py-4 px-6">
                          {(issue.conditionFine || 0) > 0 ? (
                            <span className="font-bold text-orange-600">₹{issue.conditionFine}</span>
                          ) : (
                            <span className="text-gray-300">-</span>
                          )}
                        </td>
                        <td className="py-4 px-6 text-gray-500 font-medium">{formatDate(issue.returnDate)}</td>
                        <td className="py-4 px-6">
                          <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md border ${
                            issue.condition === 'Lost' ? 'bg-red-100 text-red-600 border-red-200' :
                            issue.condition === 'Damaged' ? 'bg-orange-100 text-orange-600 border-orange-200' :
                            'bg-green-100 text-green-700 border-green-200'
                          }`}>
                            {issue.condition || 'Good'}
                          </span>
                        </td>
                        {(activeTab === 'Damaged' || activeTab === 'Lost') && (
                          <td className="py-4 px-6 max-w-[200px]">
                            {issue.remarks ? (
                              <div className="text-[11px] text-gray-600 bg-gray-50 p-2 rounded-lg border border-gray-100 break-words line-clamp-2" title={issue.remarks}>
                                {issue.remarks}
                              </div>
                            ) : (
                              <span className="text-gray-300 italic text-[11px]">No reason</span>
                            )}
                          </td>
                        )}
                      </>
                    )}
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 text-[10px] font-bold uppercase rounded-full ${status.color}`}>
                        {status.text}
                      </span>
                    </td>
                    {activeTab === 'Active' && (
                      <td className="py-4 px-6 text-center">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-600 rounded-lg text-xs font-bold">
                          <CheckCircle className="w-3.5 h-3.5" /> Active
                        </span>
                      </td>
                    )}
                  </tr>
                );
              })}
              {issues.length === 0 && !issuesLoading && (
                <tr>
                  <td colSpan={11} className="py-20 text-center">
                    <div className="flex flex-col items-center opacity-30">
                      <BookOpen className="h-12 w-12 mb-3" />
                      <p className="text-sm font-bold uppercase tracking-widest">No issue records found</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {!issuesLoading && (
          <div className="border-t border-gray-100 px-6 py-4 bg-gray-50/30">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              totalEntries={total}
              limit={limit}
            />
          </div>
        )}
      </div>

      {issueModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden">
            <IssueBook onClose={() => setIssueModal(false)} />
          </div>
        </div>
      )}

      {returnModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden">
            <ReturnBook onClose={() => setReturnModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export default IssuedBooks;
