import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/store";
import { fetchMembers, removeMember } from "../../store/features/members/membersThunks";
import ViewMemberModal from "../../Components/members/ViewMember";
import type { Member } from "../../types/Types";
import { Eye, UserPlus, Search } from "lucide-react";
import AddNewMemberModal from "../../Components/members/AddNewMember";
import toast from "react-hot-toast";

import TableSkeleton from "../../Components/shared/TableSkeleton";
import IssueBook from "../../Components/IssueBook/IssueBook";
import Pagination from "../../Components/shared/Pagination";
import { socketService } from "../../api/socketService";
import { COLORS, FONT } from "../../constant/Constant";
import { usePermissions } from "../../hooks/usePermissions";

const Members = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { checkPermission } = usePermissions();
  const { members, isLoading, total, page, limit, totalPages } = useSelector((state: RootState) => state.members);

  const [search, setSearch] = useState("");
  const [viewMember, setViewMember] = useState<Member | null>(null);
  const [showAddMember, setShowAddMember] = useState(false);
  const [showIssueBook, setShowIssueBook] = useState(false);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      dispatch(fetchMembers({ page: 1, limit, search }));
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [dispatch, search, limit]);

  useEffect(() => {
    const refreshData = () => {
      dispatch(fetchMembers({ page, limit, search }));
    };

    socketService.on("MEMBERS_UPDATED", refreshData);
    return () => {
      socketService.off("MEMBERS_UPDATED", refreshData);
    };
  }, [dispatch, page, limit, search]);

  const handlePageChange = (newPage: number) => {
    dispatch(fetchMembers({ page: newPage, limit, search }));
  };


  const filteredMembers = members.filter((member) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;
    return (
      member.name?.toLowerCase().includes(query) ||
      member.email?.toLowerCase().includes(query) ||
      member.memberId?.toLowerCase().includes(query) ||
      member.phone?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="p-4 sm:p-8 min-h-screen" style={{ fontFamily: FONT.f1 }}>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
          <input
            type="text"
            placeholder="Search members by name, email, ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-gray-100 shadow-sm outline-none focus:ring-2 focus:ring-purple-500/10 focus:border-purple-400 transition-all text-sm"
          />
        </div>
        
        <div className="flex gap-3 w-full sm:w-auto">
          {checkPermission('CAN_MANAGE_MEMBERS') ? (
            <button
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#4F39F6] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
              onClick={() => setShowAddMember(true)}
            >
              <UserPlus className="h-4 w-4" />
              Add Member
            </button>
          ) : (
            <div className="flex-1 sm:flex-none px-6 py-2.5 bg-gray-100 text-gray-400 rounded-xl text-sm font-bold text-center cursor-not-allowed">
              Add Member (Restricted)
            </div>
          )}

          {checkPermission('CAN_MANAGE_ISSUES') ? (
            <button 
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#0A0A0A] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-xl shadow-gray-100 hover:bg-gray-800 transition-all active:scale-95"
              onClick={() => setShowIssueBook(true)}
            >
              Issue Book
            </button>
          ) : (
            <div className="flex-1 sm:flex-none px-6 py-2.5 bg-gray-100 text-gray-400 rounded-xl text-sm font-bold text-center cursor-not-allowed">
              Issue Book (Restricted)
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-50/50 text-gray-400 uppercase text-[10px] font-bold tracking-widest border-b border-gray-100">
                <th className="px-6 py-4 text-left">Member ID</th>
                <th className="px-6 py-4 text-left">Name</th>
                <th className="px-6 py-4 text-left">Contact Info</th>
                <th className="px-6 py-4 text-left">Active Issues</th>
                <th className="px-6 py-4 text-left">Joined Date</th>
                <th className="px-6 py-4 text-right pr-10">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading && filteredMembers.length === 0 ? (
                <TableSkeleton rows={8} columns={6} />
              ) : (
                <>
                  {filteredMembers.map((member) => {
                    const activeCount = member.booksHeld ?? member.currentlyBorrowed ?? 0;
                    const joinedDate = member.joined || member.memberSince || member.createdAt;

                    return (
                      <tr key={member._id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-6 py-4 text-[#4F39F6] font-mono font-bold text-xs">
                          {member.memberId || member._id.slice(-8)}
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-gray-900">{member.name}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-900 font-medium">{member.email}</p>
                          <p className="text-gray-400 text-xs mt-0.5">{member.phone || member.phoneNumber || '-'}</p>
                        </td>
                        <td className="px-6 py-4">
                          {activeCount > 0 ? (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-100 text-orange-700">
                              {activeCount} Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-700">
                              None
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-gray-500 font-medium">
                          {joinedDate ? new Date(joinedDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-end gap-2 transition-opacity">
                            <button
                              className="p-2 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
                              onClick={() => setViewMember(member)}
                              title="View details"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {!isLoading && filteredMembers.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center opacity-40">
                          <UserPlus className="h-12 w-12 mb-3" />
                          <p className="text-sm font-bold uppercase tracking-wider">No members found</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>
        
        {!isLoading && (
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

      {showAddMember && <AddNewMemberModal onClose={() => setShowAddMember(false)} />}
      
      {viewMember && (
        <ViewMemberModal
          member={viewMember}
          onClose={() => setViewMember(null)}
          finePerDay={5}
        />
      )}
      
      {showIssueBook && <IssueBook onClose={() => setShowIssueBook(false)} />}
    </div>
  );
};

export default Members;
