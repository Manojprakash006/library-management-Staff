import React from "react";
import type { Member } from "../../types/Types"; 
import { Mail, Phone, Calendar, BookOpen, User, Receipt } from "lucide-react";

type ViewMemberModalProps = { 
  member: Member;
  onClose: () => void; 
  finePerDay?: number;    
};

const FINE_PER_DAY = 5;

function daysBetween(dateStr: string): number {
  const due = new Date(dateStr);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  due.setHours(0, 0, 0, 0);
  const diff = Math.floor((now.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
  return diff; // positive = overdue
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function fineFor(book: any, ratePerDay: number): number {
  const days = daysBetween(book.dueDate);
  return days > 0 ? days * ratePerDay : 0;
}

const InfoRow: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: string;
}> = ({ icon, label, value }) => (
  <div className="flex flex-col gap-0.5 min-w-0">
    <span className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium uppercase tracking-wide">
      <span className="shrink-0">{icon}</span>
      {label}
    </span>
    <span className="text-sm font-semibold text-gray-900 pl-5 wrap-break-word leading-snug">
      {value || '-'}
    </span>
  </div>
);

const StatCard: React.FC<{
  value: number | string;
  label: string;
  accent?: string;
}> = ({ value, label, accent = "text-gray-900" }) => (
  <div className="flex-1 flex flex-col items-center justify-center py-3 bg-gray-50 rounded-xl border border-gray-100">
    <span className={`text-xl font-bold ${accent}`}>{value}</span>
    <span className="text-[11px] text-gray-400 mt-0.5 text-center">{label}</span>
  </div>
);

const ViewMemberModal: React.FC<ViewMemberModalProps> = ({
  member,
  onClose,
  finePerDay = FINE_PER_DAY,
}) => {
  const booksHeld = member.booksHeld || 0;
  const booksAtHome = member.booksAtHome || 0;
  const readingInside = member.readingInsideLibrary || 0;
  const totalFines = member.totalFines || 0;
  const paidFines = (member as any).paidFines || 0;
  const fineHistory = (member as any).fineHistory || [];
  
  const books = (member.borrowingHistory || member.issuedBooks || [])
    .filter((b: any) => b.status === "Active" || !b.returnDate);

  const joinedDate = member.membershipDate || member.joined || member.memberSince || member.createdAt;

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto custom-scrollbar shadow-2xl flex flex-col">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 sticky top-0 bg-white z-10 rounded-t-2xl">
          <div className="w-10 h-10 rounded-xl bg-[#4F39F6] flex items-center justify-center shrink-0">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-bold text-base text-gray-900">Member Details</p>
              {member.isActive && (
                <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Active</span>
              )}
            </div>
            <p className="text-xs text-gray-400 mt-0.5 truncate uppercase font-medium tracking-tight">
              {member.memberId || 'ID NOT ASSIGNED'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-auto p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600 shrink-0"
          >
            ✕
          </button>
        </div>

        <div className="px-5 py-5 space-y-5">
          <div className="bg-[#F5F3FF] rounded-xl px-4 py-4 border border-indigo-100 grid grid-cols-2 gap-x-6 gap-y-3">
            <InfoRow
              icon={<User className="h-4 w-4 text-indigo-500" />}
              label="Name"
              value={member.name}
            />
             <InfoRow
              icon={<Mail className="h-4 w-4 text-indigo-500" />}
              label="Email"
              value={member.email}
            />
            <InfoRow
              icon={<Phone className="h-4 w-4 text-indigo-500" />}
              label="Phone"
              value={member.phoneNumber || member.phone || '-'}
            />
            <InfoRow
              icon={<Calendar className="h-4 w-4 text-indigo-500" />}
              label="Member Since"
              value={joinedDate ? new Date(joinedDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <StatCard
              value={booksHeld}
              label="Held"
              accent={booksHeld > 0 ? "text-[#155DFC]" : "text-gray-900"}
            />
            <StatCard
              value={booksAtHome}
              label="Home"
              accent={booksAtHome > 0 ? "text-orange-500" : "text-gray-900"}
            />
            <StatCard
              value={readingInside}
              label="Inside"
              accent={readingInside > 0 ? "text-indigo-600" : "text-gray-900"}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <StatCard
              value={`₹${totalFines}`}
              label="Pending Fines"
              accent={totalFines > 0 ? "text-[#FB2C36]" : "text-gray-900"}
            />
            <StatCard
              value={`₹${paidFines}`}
              label="Paid Fines"
              accent={paidFines > 0 ? "text-green-600" : "text-gray-900"}
            />
          </div>

          {books.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-4 h-4 text-indigo-500" />
                <p className="font-semibold text-sm text-gray-800">Current Issues</p>
              </div>

              <div className="flex flex-col gap-3">
                {books.map((book, index) => {
                  const overdueDays = daysBetween(book.dueDate);
                  const isOverdue = overdueDays > 0;
                  const bookFine = fineFor(book, finePerDay);

                  return (
                    <div
                      key={book._id || book.id || index}
                      className={`rounded-xl border px-4 py-3 ${
                        isOverdue
                          ? "bg-red-50 border-red-200"
                          : "bg-gray-50 border-gray-100"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-medium text-gray-500">
                            ID: <span className="text-[#4F39F6] font-semibold">{book.id || book.bookId}</span>
                          </span>
                          {isOverdue && (
                            <span className="inline-flex items-center gap-1 bg-[#FB2C36] text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                              ⚠ Overdue
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="font-semibold text-sm text-gray-900">{book.title || book.bookTitle}</p>
                      <p className="text-xs text-gray-500 mb-2">{book.author}</p>

                      <div className="grid grid-cols-2 gap-x-4 text-xs mt-1">
                        <div>
                          <span className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Due Date</span>
                          <p className={`font-medium ${isOverdue ? "text-[#FB2C36]" : "text-gray-700"}`}>
                            {formatDate(book.dueDate)}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Status</span>
                          <p className={`font-semibold ${isOverdue ? "text-[#FB2C36]" : "text-emerald-600"}`}>
                            {isOverdue ? `${overdueDays}d overdue` : "Active"}
                          </p>
                        </div>
                      </div>

                      {isOverdue && bookFine > 0 && (
                        <div className="mt-2.5 flex items-center justify-between bg-red-100 rounded-lg px-3 py-1.5 text-xs text-red-700">
                          <span className="font-medium">Fine Amount:</span>
                          <span className="font-bold">₹{bookFine}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {fineHistory.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Receipt className="w-4 h-4 text-green-600" />
                <p className="font-semibold text-sm text-gray-800">Fine Payment History</p>
              </div>
              <div className="space-y-2">
                {fineHistory.map((history: any, idx: number) => (
                  <div key={idx} className="bg-gray-50 border border-gray-100 rounded-xl p-3 flex justify-between items-center group hover:bg-white hover:border-green-200 transition-all">
                    <div>
                      <p className="text-xs font-bold text-gray-900 mb-0.5">{history.reason}</p>
                      <p className="text-[10px] text-gray-400 flex items-center gap-1.5 font-medium">
                        {history.paidAt ? formatDate(history.paidAt) : '-'} • 
                        <span className="text-green-600 bg-green-50 px-1 rounded">{history.paymentMethod}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-green-600">₹{history.amount}</p>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">{history.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!books.length && !fineHistory.length && (
            <div className="flex flex-col items-center justify-center py-6 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
              <p className="text-sm font-medium text-gray-400">No active history found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewMemberModal;
